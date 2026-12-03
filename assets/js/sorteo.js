/* Sorteo Navideño 2026: tarjetas de premios desplegables y formulario de participación. */
(function () {
  "use strict";

  var ENDPOINT = "https://n8n.marcostudio.link/webhook/sorteo-navidad-2026";
  var ORIGEN = "web-sorteo-navidad-2026";
  var MAX_BYTES = 12 * 1024 * 1024;      // tope de la foto antes de enviarla
  var TIMEOUT_MS = 60000;

  function track(name, params) {
    try { if (window.ganaderaTrack) window.ganaderaTrack(name, params || {}); } catch (_) { /* nunca interrumpe */ }
  }

  /* ---------------- Tarjetas de premios ---------------- */
  function initPremios() {
    var cards = Array.prototype.slice.call(document.querySelectorAll(".prize-card"));
    if (!cards.length) return;

    function setOpen(card, open) {
      var head = card.querySelector(".prize-head");
      var panel = card.querySelector(".prize-panel");
      card.classList.toggle("is-open", open);
      head.setAttribute("aria-expanded", open ? "true" : "false");
      head.tabIndex = open ? -1 : 0;
      panel.setAttribute("aria-hidden", open ? "false" : "true");
      var img = panel.querySelector("img");
      if (open && img && img.loading === "lazy") img.loading = "eager";
    }

    cards.forEach(function (card) {
      var head = card.querySelector(".prize-head");
      var close = card.querySelector(".prize-close");
      head.addEventListener("click", function () {
        var abrir = !card.classList.contains("is-open");
        if (abrir) {
          // En celular se abre una sola a la vez para que la página no se haga eterna.
          if (!window.matchMedia("(min-width:981px)").matches) {
            cards.forEach(function (c) { if (c !== card) setOpen(c, false); });
          }
          track("sorteo_premio_abierto", { premio: card.getAttribute("data-premio") });
        }
        setOpen(card, abrir);
      });
      close.addEventListener("click", function () {
        setOpen(card, false);
        head.focus({ preventScroll: true });
      });
      card.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && card.classList.contains("is-open")) {
          setOpen(card, false);
          head.focus({ preventScroll: true });
        }
      });
      setOpen(card, false);
    });

    // En escritorio entran las tres: arrancan abiertas (se pueden cerrar con la X).
    if (window.matchMedia("(min-width:981px)").matches) {
      cards.forEach(function (c) { setOpen(c, true); });
    }
  }

  /* ---------------- Formulario ---------------- */
  function normalizarTelefono(valor) {
    var t = String(valor || "").replace(/\D/g, "");
    if (t.indexOf("549") === 0 && t.length === 13) t = t.slice(3);
    else if (t.indexOf("54") === 0 && t.length === 12) t = t.slice(2);
    if (t.charAt(0) === "0" && t.length === 11) t = t.slice(1);
    return t;
  }

  // Achica fotos grandes del celular para que suban rápido. Si algo falla, manda la original.
  function achicarFoto(file) {
    return new Promise(function (resolve) {
      var comprimible = /^image\/(jpeg|png|webp)$/i.test(file.type);
      if (!comprimible || file.size < 1.5 * 1024 * 1024 || !window.URL || !document.createElement("canvas").toBlob) {
        resolve(file); return;
      }
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        try {
          var max = 1800;
          var escala = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
          var w = Math.round(img.naturalWidth * escala);
          var h = Math.round(img.naturalHeight * escala);
          var canvas = document.createElement("canvas");
          canvas.width = w; canvas.height = h;
          canvas.getContext("2d").drawImage(img, 0, 0, w, h);
          canvas.toBlob(function (blob) {
            URL.revokeObjectURL(url);
            if (!blob || blob.size >= file.size) { resolve(file); return; }
            resolve(new File([blob], (file.name || "ticket").replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" }));
          }, "image/jpeg", 0.85);
        } catch (_) { URL.revokeObjectURL(url); resolve(file); }
      };
      img.onerror = function () { URL.revokeObjectURL(url); resolve(file); };
      img.src = url;
    });
  }

  function initFormulario() {
    var form = document.getElementById("sorteo-form");
    if (!form) return;
    var box = form.closest(".sorteo-box");
    var msg = form.querySelector(".sorteo-msg");
    var btn = form.querySelector(".sorteo-submit");
    var fileInput = form.querySelector("input[type=file]");
    var fileName = form.querySelector(".sorteo-file-name");
    var fileIcon = form.querySelector(".sorteo-file-icon");
    var iconoOriginal = fileIcon ? fileIcon.innerHTML : "";
    var previewUrl = null;

    function mostrarError(texto) {
      msg.textContent = texto;
      msg.className = "sorteo-msg is-error";
    }
    function limpiarError() { msg.textContent = ""; msg.className = "sorteo-msg"; }
    function limpiarPreview() {
      if (previewUrl) { URL.revokeObjectURL(previewUrl); previewUrl = null; }
      if (fileIcon) fileIcon.innerHTML = iconoOriginal;
      if (fileName) fileName.textContent = "Todavía no elegiste ninguna foto";
    }

    fileInput.addEventListener("change", function () {
      limpiarError();
      var f = fileInput.files && fileInput.files[0];
      if (!f) { limpiarPreview(); return; }
      fileName.textContent = f.name;
      if (/^image\//i.test(f.type) && window.URL && fileIcon) {
        if (previewUrl) URL.revokeObjectURL(previewUrl);
        previewUrl = URL.createObjectURL(f);
        fileIcon.innerHTML = "";
        var im = new Image();
        im.alt = "";
        im.src = previewUrl;
        fileIcon.appendChild(im);
      }
    });

    var otra = box.querySelector(".sorteo-ok button");
    if (otra) otra.addEventListener("click", function () {
      box.classList.remove("is-done");
      form.reset();
      limpiarPreview();
      limpiarError();
      var primero = form.querySelector("input[name=nombre]");
      if (primero) primero.focus();
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      limpiarError();

      var nombre = form.nombre.value.replace(/\s+/g, " ").trim();
      var tel = normalizarTelefono(form.telefono.value);
      var foto = fileInput.files && fileInput.files[0];

      if (form.website && form.website.value.trim() !== "") return;   // trampa para bots
      if (nombre.length < 3) { mostrarError("Escribí tu nombre y apellido."); form.nombre.focus(); return; }
      if (!/^[1-9]\d{9}$/.test(tel)) {
        mostrarError("El teléfono tiene que tener 10 números, sin 0 y sin 15. Ejemplo: 1141951939.");
        form.telefono.focus(); return;
      }
      if (!foto) { mostrarError("Subí la foto de tu ticket."); return; }
      if (!/^image\//i.test(foto.type) && !/\.(jpe?g|png|heic|heif|webp)$/i.test(foto.name || "")) {
        mostrarError("La foto del ticket tiene que ser una imagen (JPG, PNG o HEIC)."); return;
      }

      btn.disabled = true;
      btn.classList.add("is-loading");
      var textoBtn = btn.querySelector(".label");
      var textoOriginal = textoBtn.textContent;
      textoBtn.textContent = "Enviando…";

      achicarFoto(foto).then(function (archivo) {
        if (archivo.size > MAX_BYTES) {
          throw { amigable: "La foto es muy pesada. Sacala de nuevo o elegí una más liviana." };
        }
        var datos = new FormData();
        datos.append("nombre", nombre);
        datos.append("telefono", tel);
        datos.append("origen", ORIGEN);
        datos.append("website", "");
        var q = new URLSearchParams(window.location.search);
        ["utm_source", "utm_medium", "utm_campaign"].forEach(function (k) {
          if (q.get(k)) datos.append(k, q.get(k).slice(0, 80));
        });
        datos.append("ticket", archivo, archivo.name || "ticket.jpg");

        var ctrl = window.AbortController ? new AbortController() : null;
        var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, TIMEOUT_MS) : null;
        return fetch(ENDPOINT, { method: "POST", body: datos, signal: ctrl ? ctrl.signal : undefined })
          .then(function (r) {
            if (timer) clearTimeout(timer);
            return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, json: j }; });
          });
      }).then(function (res) {
        if (res.json && res.json.ok) {
          box.classList.add("is-done");
          form.reset();
          limpiarPreview();
          track("sorteo_participacion_enviada");
          var ok = box.querySelector(".sorteo-ok");
          if (ok) ok.scrollIntoView({ block: "center", behavior: "smooth" });
        } else {
          mostrarError((res.json && res.json.error) || "Hubo un problema al guardar tu participación. Probá de nuevo en unos minutos.");
        }
      }).catch(function (err) {
        mostrarError(err && err.amigable ? err.amigable :
          "No pudimos enviar tu participación. Revisá tu conexión y probá de nuevo.");
      }).then(function () {
        btn.disabled = false;
        btn.classList.remove("is-loading");
        textoBtn.textContent = textoOriginal;
      });
    });
  }

  /* ---------------- Mostrar la sección ---------------- */
  // La sección arranca oculta: se abre desde el banner, la franja o una URL con #sorteo.
  function abrirSorteo() {
    var seccion = document.getElementById("sorteo");
    if (!seccion) return;
    seccion.hidden = false;
    var reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    seccion.scrollIntoView({ behavior: reducir ? "auto" : "smooth", block: "start" });
    var titulo = document.getElementById("sorteo-titulo");
    if (titulo) {
      titulo.tabIndex = -1;
      titulo.focus({ preventScroll: true });
    }
  }

  function initApertura() {
    document.addEventListener("click", function (e) {
      var link = e.target.closest && e.target.closest('a[href="#sorteo"]');
      if (!link || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      abrirSorteo();
    });
    function abrirSegunHash() { if (window.location.hash === "#sorteo") abrirSorteo(); }
    window.addEventListener("hashchange", abrirSegunHash);
    abrirSegunHash();
    // Al terminar de cargar se repite: la carga puede cortar el scroll y sacar el foco.
    if (document.readyState !== "complete") {
      window.addEventListener("load", function () { setTimeout(abrirSegunHash, 0); });
    }
  }

  function init() { initPremios(); initFormulario(); initApertura(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
