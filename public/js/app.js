/* ============================================================
   APP.JS — Funciones compartidas por todas las páginas (estilo DarkInk)
   1. Marca de JavaScript activo y año del pie
   2. Menú lateral con foco atrapado, tecla Esc y cierre al tocar el fondo
   3. Encabezado sólido al bajar y botón «volver arriba»
   4. Apariciones al bajar
   5. Carrusel de la galería (flechas)
   6. Visor de fotos y filtros de la Galería
   7. Utilidades de formularios (avisos de error en español)
   8. Formulario de contacto
   Todo el texto que se pinta usa textContent, nunca innerHTML.
   ============================================================ */

(function () {
  'use strict';

  // ---------- Utilidades ----------
  function $(selector, ctx) {
    return (ctx || document).querySelector(selector);
  }

  function $all(selector, ctx) {
    return Array.from((ctx || document).querySelectorAll(selector));
  }

  function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  // ---------- 1. JavaScript activo y año ----------
  // Las apariciones solo se esconden con .con-js; sin JavaScript todo se ve.
  document.documentElement.classList.add('con-js');

  const yearEl = $('#anio');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // ---------- 2. Menú lateral ----------
  const menuBtn = $('.menu-boton');
  const sideMenu = $('#side-menu');
  const panel = $('.side-menu__panel');
  const closeBtn = $('.side-menu__cerrar');
  const backdrop = $('.side-menu__fondo');

  let lastFocusedElement = null;
  let focusableElements = [];
  let isAnimating = false;

  function getFocusableElements() {
    focusableElements = $all(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      sideMenu
    ).filter(function (el) { return el.offsetParent !== null; });
  }

  function trapFocus(e) {
    if (e.key !== 'Tab') return;
    if (focusableElements.length === 0) {
      e.preventDefault();
      return;
    }
    const first = focusableElements[0];
    const last = focusableElements[focusableElements.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function openMenu() {
    if (isAnimating) return;
    lastFocusedElement = document.activeElement;
    sideMenu.hidden = false;
    // Leer offsetWidth obliga a calcular la posición inicial (fuera de la pantalla);
    // después se pone .is-open y la transición del CSS sí se ve.
    void (panel || sideMenu).offsetWidth;
    sideMenu.classList.add('is-open');
    menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.setAttribute('aria-label', 'Cerrar menú');
    getFocusableElements();
    document.addEventListener('keydown', trapFocus);
    document.body.style.overflow = 'hidden';
    setTimeout(function () {
      if (focusableElements.length > 0) focusableElements[0].focus();
    }, 50);
  }

  function closeMenu() {
    if (isAnimating || sideMenu.hidden) return;

    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Abrir menú');
    document.removeEventListener('keydown', trapFocus);
    document.body.style.overflow = '';
    sideMenu.classList.remove('is-open');

    function finishClose() {
      isAnimating = false;
      sideMenu.hidden = true;
      if (lastFocusedElement) lastFocusedElement.focus();
    }

    if (prefersReducedMotion() || !panel) {
      finishClose();
      return;
    }

    isAnimating = true;

    function onTransitionEnd(e) {
      if (e.target !== panel || e.propertyName !== 'transform') return;
      panel.removeEventListener('transitionend', onTransitionEnd);
      clearTimeout(respaldo);
      finishClose();
    }

    // Respaldo por si «transitionend» no llega (0,1 s de retraso + 0,5 s + margen).
    const respaldo = setTimeout(function () {
      panel.removeEventListener('transitionend', onTransitionEnd);
      finishClose();
    }, 700);

    panel.addEventListener('transitionend', onTransitionEnd);
  }

  if (menuBtn && sideMenu) {
    menuBtn.addEventListener('click', function () {
      if (sideMenu.hidden) openMenu();
      else closeMenu();
    });
    if (closeBtn) closeBtn.addEventListener('click', closeMenu);
    if (backdrop) backdrop.addEventListener('click', closeMenu);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !sideMenu.hidden) closeMenu();
    });

    // Un enlace a la misma página (o a un ancla) debe cerrar el menú.
    $all('.side-menu__enlace', sideMenu).forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
  }

  // ---------- 3. Encabezado sólido y «volver arriba» ----------
  const header = $('.header');
  const scrollTopBtn = $('.scroll-top');
  let scrollPendiente = false;

  function alBajar() {
    scrollPendiente = false;
    const y = window.scrollY;
    if (header) header.classList.toggle('header--solido', y > 50);
    if (scrollTopBtn) scrollTopBtn.classList.toggle('visible', y > 300);
  }

  window.addEventListener('scroll', function () {
    if (scrollPendiente) return;
    scrollPendiente = true;
    setTimeout(alBajar, 100);
  }, { passive: true });
  alBajar();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      // Devolver el foco al inicio para quien navega con teclado.
      const logo = $('.header .logo');
      if (logo) logo.focus({ preventScroll: true });
    });
  }

  // ---------- 4. Apariciones al bajar ----------
  const aparecer = $all('.aparecer');
  if (aparecer.length) {
    if ('IntersectionObserver' in window && !prefersReducedMotion()) {
      const observador = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (entrada) {
          if (entrada.isIntersecting) {
            entrada.target.classList.add('visible');
            observador.unobserve(entrada.target);
          }
        });
      }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
      aparecer.forEach(function (el) { observador.observe(el); });
    } else {
      aparecer.forEach(function (el) { el.classList.add('visible'); });
    }
  }

  // ---------- 5. Carrusel ----------
  $all('.carrusel').forEach(function (carrusel) {
    const pista = $('.carrusel__pista', carrusel);
    const anterior = $('.carrusel__flecha--anterior', carrusel);
    const siguiente = $('.carrusel__flecha--siguiente', carrusel);
    if (!pista) return;

    function paso() {
      const elemento = $('.carrusel__elemento', pista);
      return elemento ? elemento.getBoundingClientRect().width : pista.clientWidth;
    }

    function mover(direccion) {
      pista.scrollBy({
        left: direccion * paso(),
        behavior: prefersReducedMotion() ? 'auto' : 'smooth'
      });
    }

    if (anterior) anterior.addEventListener('click', function () { mover(-1); });
    if (siguiente) siguiente.addEventListener('click', function () { mover(1); });
  });

  // ---------- 6. Visor de fotos ----------
  const visor = $('.visor');
  const fotos = $all('.foto-galeria');
  if (visor && fotos.length && typeof visor.showModal === 'function') {
    const visorImg = $('.visor__imagen', visor);
    const visorTitulo = $('.visor__titulo', visor);
    let indice = 0;
    let origen = null;

    // Solo las fotos a la vista: en la Galería el filtro esconde las de otras categorías.
    function fotosVisibles() {
      return fotos.filter(function (foto) { return !foto.closest('[hidden]'); });
    }

    function mostrar(i) {
      const lista = fotosVisibles();
      if (!lista.length) return;
      indice = (i + lista.length) % lista.length;
      const img = $('img', lista[indice]);
      const titulo = lista[indice].getAttribute('data-titulo') || '';
      if (img) {
        visorImg.src = img.currentSrc || img.src;
        visorImg.alt = img.alt;
      }
      visorTitulo.textContent = titulo;
    }

    fotos.forEach(function (foto) {
      foto.addEventListener('click', function () {
        origen = foto;
        mostrar(fotosVisibles().indexOf(foto));
        visor.showModal();
      });
    });

    $('.visor__boton--cerrar', visor).addEventListener('click', function () { visor.close(); });
    $('.visor__boton--anterior', visor).addEventListener('click', function () { mostrar(indice - 1); });
    $('.visor__boton--siguiente', visor).addEventListener('click', function () { mostrar(indice + 1); });

    // Flechas del teclado dentro del visor.
    visor.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') mostrar(indice - 1);
      if (e.key === 'ArrowRight') mostrar(indice + 1);
    });

    // Clic fuera de la foto (sobre el fondo del diálogo) cierra.
    visor.addEventListener('click', function (e) {
      if (e.target === visor) visor.close();
    });

    // Al cerrar (botón, Esc o fondo) el foco vuelve a la foto que se abrió.
    visor.addEventListener('close', function () {
      if (origen) origen.focus();
    });
  }

  // ---------- 6b. Filtros de la Galería ----------
  // Cada botón tiene data-filtro ('todo' o una categoría); cada foto, data-categoria.
  const filtros = $all('.filtros__boton');
  if (filtros.length) {
    const elementos = $all('.mosaico__elemento');
    const aviso = $('.filtros__aviso');
    filtros.forEach(function (boton) {
      boton.addEventListener('click', function () {
        const filtro = boton.getAttribute('data-filtro');
        filtros.forEach(function (b) { b.setAttribute('aria-pressed', String(b === boton)); });
        let visibles = 0;
        elementos.forEach(function (el) {
          const mostrarEl = filtro === 'todo' || el.getAttribute('data-categoria') === filtro;
          el.hidden = !mostrarEl;
          if (mostrarEl) visibles += 1;
        });
        // Aviso para lectores de pantalla (y a la vista si no hay fotos de esa categoría).
        if (aviso) {
          aviso.textContent = visibles
            ? 'Mostrando ' + visibles + (visibles === 1 ? ' foto.' : ' fotos.')
            : 'Todavía no hay fotos en esta categoría.';
        }
      });
    });
  }

  // ---------- 7. Utilidades de formularios (las usan también los scripts de cada página) ----------
  const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const telefonoValido = /^[0-9 +()-]{7,20}$/;

  // Muestra (o quita, si mensaje está vacío) el aviso de error de un campo.
  function ponerError(control, mensaje) {
    // En la casilla (etiqueta en fila) el aviso va debajo, después de la etiqueta.
    const casilla = control.closest('.casilla');
    const campo = control.closest('.campo') || control.parentElement;
    let error = casilla
      ? (casilla.nextElementSibling && casilla.nextElementSibling.classList.contains('campo__error') ? casilla.nextElementSibling : null)
      : $('.campo__error', campo);
    // Descripción propia del campo (por ejemplo, la nota de formatos), que se conserva.
    if (!control.hasAttribute('data-descripcion')) {
      control.setAttribute('data-descripcion', control.getAttribute('aria-describedby') || '');
    }
    const base = control.getAttribute('data-descripcion');
    if (mensaje) {
      if (!error) {
        error = document.createElement('p');
        error.className = 'campo__error';
        error.id = (control.id || control.name) + '-error';
        if (casilla) casilla.insertAdjacentElement('afterend', error);
        else campo.appendChild(error);
      }
      error.textContent = mensaje;
      control.setAttribute('aria-invalid', 'true');
      control.setAttribute('aria-describedby', (base + ' ' + error.id).trim());
    } else {
      if (error) error.remove();
      control.removeAttribute('aria-invalid');
      if (base) control.setAttribute('aria-describedby', base);
      else control.removeAttribute('aria-describedby');
    }
  }

  window.tattooFormularios = Object.freeze({
    ponerError: ponerError,
    correoValido: correoValido,
    telefonoValido: telefonoValido
  });

  // ---------- 8. Formulario de contacto ----------
  const form = $('#form-contacto');
  if (form) {
    const estado = $('.formulario__estado', form);
    const boton = $('button[type="submit"]', form);
    function validar() {
      const nombre = form.elements.nombre;
      const correo = form.elements.correo;
      const telefono = form.elements.telefono;
      const mensaje = form.elements.mensaje;
      const datos = form.elements.datos;
      const errores = [];

      const n = nombre.value.trim();
      ponerError(nombre, n.length < 2 ? 'Escribe tu nombre.' : '');
      if (n.length < 2) errores.push(nombre);

      const c = correo.value.trim();
      const cMal = !correoValido.test(c);
      ponerError(correo, cMal ? 'Escribe un correo válido, por ejemplo nombre@correo.com.' : '');
      if (cMal) errores.push(correo);

      const t = telefono.value.trim();
      const tMal = t !== '' && !telefonoValido.test(t);
      ponerError(telefono, tMal ? 'Escribe solo números (puedes usar +, espacios o guiones).' : '');
      if (tMal) errores.push(telefono);

      const m = mensaje.value.trim();
      ponerError(mensaje, m.length < 10 ? 'Cuéntanos un poco más (mínimo 10 letras).' : '');
      if (m.length < 10) errores.push(mensaje);

      ponerError(datos, datos.checked ? '' : 'Debes autorizar el tratamiento de tus datos para enviar el mensaje.');
      if (!datos.checked) errores.push(datos);

      return errores;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (boton.disabled) return; // evita el doble clic
      const errores = validar();
      if (errores.length) {
        estado.textContent = 'Revisa los campos marcados.';
        errores[0].focus();
        return;
      }
      boton.disabled = true;
      // Todavía no hay base de datos: el envío real se conecta en la Fase 3 (Supabase).
      estado.textContent = 'Gracias. El envío de mensajes aún no está activo; mientras tanto escríbenos por WhatsApp al 320 564 6081.';
      setTimeout(function () { boton.disabled = false; }, 1500);
    });
  }
})();
