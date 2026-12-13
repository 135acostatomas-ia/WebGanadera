const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "..", "assets", "js", "main.js"), "utf8");
const localStorage = {
  getItem() { return null; },
  setItem() {}
};
const document = {
  addEventListener() {},
  getElementById() { return null; },
  querySelectorAll() { return []; }
};
const window = {
  addEventListener() {},
  matchMedia() { return { addEventListener() {} }; },
  location: { pathname: "", search: "" }
};
const context = vm.createContext({
  console,
  document,
  localStorage,
  location: window.location,
  navigator: {},
  setInterval() {},
  setTimeout() {},
  URLSearchParams,
  window
});
vm.runInContext(source, context);

test("formatea una oferta x1 con el peso primero", () => {
  assert.equal(
    context.formatearLineaPedido({ nombre: "Suprema 2kg", categoria: "OFERTA", precio: 10000, cantidad: 2 }),
    "• 2 KG SUPREMA (OFERTA)"
  );
});

test("junta la aclaración de la oferta en un solo paréntesis", () => {
  assert.equal(
    context.formatearLineaPedido({
      nombre: "Paleta 2kg",
      categoria: "OFERTA",
      precio: 10000,
      cantidad: 2,
      preparacion: "En un solo trozo"
    }),
    "• 2 KG PALETA (EN UN SOLO TROZO, OFERTA)"
  );
});

test("convierte una oferta x2 en el peso total y omite el sufijo x2", () => {
  assert.equal(
    context.formatearLineaPedido({ nombre: "Suprema 2kg", categoria: "OFERTA", precio: 10000, cantidad: 4 }),
    "• 4 KG SUPREMA (OFERTA)"
  );
});

test("mantiene el orden del carrito al mezclar productos comunes y ofertas", () => {
  const items = [
    { nombre: "Asado americano", categoria: "Vacuno", precio: 10000, cantidad: 4 },
    { nombre: "Suprema 2kg", categoria: "OFERTA", precio: 10000, cantidad: 2 },
    { nombre: "Cuadrada", categoria: "Vacuno", precio: 9000, cantidad: 2, preparacion: "Cortado grueso" },
    { nombre: "Paleta 2kg", categoria: "OFERTA", precio: 10000, cantidad: 2, preparacion: "En un solo trozo" }
  ];

  assert.equal(items.map(context.formatearLineaPedido).join("\n"), [
    "• Asado americano: 4 kg — $40.000",
    "• 2 KG SUPREMA (OFERTA)",
    "• Cuadrada — Cortado grueso: 2 kg — $18.000",
    "• 2 KG PALETA (EN UN SOLO TROZO, OFERTA)"
  ].join("\n"));
});

test("no cambia la línea de un producto común", () => {
  assert.equal(
    context.formatearLineaPedido({ nombre: "Asado americano", categoria: "Vacuno", precio: 10000, cantidad: 1.5 }),
    "• Asado americano: 1.5 kg — $15.000"
  );
});

test("una oferta hereda las preparaciones de su producto base", () => {
  assert.deepEqual(
    Array.from(context.preparacionesProducto("Paleta 2kg")),
    ["En un trozo", "Picado", "Churrasco grueso", "Churrasco fino"]
  );
});

test("las cantidades de ofertas avanzan por pack", () => {
  assert.equal(context.pasoProducto("Suprema 2kg", "OFERTA"), 2);
  assert.equal(context.mostrarCantidad(4, "Suprema 2kg", "OFERTA"), "2 packs (4 kg)");
});

test("renderiza ofertas con imágenes, filtros y acciones según sus preparaciones", () => {
  const container = { innerHTML: "" };
  context.document.getElementById = id => id === "ofertas-cols" ? container : null;
  context.renderOfertas([
    { nombre: "Paleta 2kg", categoria: "Combos", precio: 33500, imagen: "" },
    { nombre: "Espinazo 3kg", categoria: "Combos", precio: 14999, imagen: "" }
  ]);

  assert.match(container.innerHTML, /Filtrar ofertas por tipo de carne/);
  assert.match(container.innerHTML, /class="oferta-imagen"/);
  assert.match(container.innerHTML, /Elegir presentación/);
  assert.match(container.innerHTML, /Agregar al carrito/);
  assert.match(container.innerHTML, /data-oferta-categoria="Vacuno"/);
});

test("guarda una oferta con su preparación sin perder la categoría de oferta", () => {
  context.document.getElementById = () => null;
  vm.runInContext(`
    carrito = [];
    productoModalActual = { nombre: "Paleta 2kg", categoria: "OFERTA", precio: 33500 };
    preparacionProductoModal = "En un trozo";
    cantidadProductoModal = 2;
    confirmarProductoDetalle();
  `, context);

  const item = JSON.parse(vm.runInContext("JSON.stringify(carrito[0])", context));
  assert.deepEqual(item, {
    nombre: "Paleta 2kg",
    categoria: "OFERTA",
    precio: 33500,
    cantidad: 2,
    preparacion: "En un trozo"
  });
});
