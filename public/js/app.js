/* ============================================================
   APP.JS — Funcionalidad base compartida por todas las páginas
   - Menú lateral (off-canvas) con foco atrapado y tecla Esc
   - Botón volver arriba (visible tras scroll)
   - Año actual en el pie de página
   ============================================================ */

(function () {
  'use strict';

  // ---------- Utilidades ----------
  function $(selector, ctx = document) {
    return ctx.querySelector(selector);
  }

  function $all(selector, ctx = document) {
    return Array.from(ctx.querySelectorAll(selector));
  }

  // ---------- 1. Año actual en el pie ----------
  const yearEl = $('#year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ---------- 2. Menú lateral (off-canvas) ----------
  const menuBtn = $('.header__menu-btn');
  const sideMenu = $('#side-menu');
  const closeBtn = $('.side-menu__close');
  const backdrop = $('.side-menu__backdrop');
  const menuLinks = $all('.side-menu__link');
  const panel = $('.side-menu__panel');

  let lastFocusedElement = null;
  let focusableElements = [];
  let isAnimating = false;

  function getFocusableElements() {
    focusableElements = $all(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      sideMenu
    ).filter(el => el.offsetParent !== null); // solo visibles
  }

  function trapFocus(e) {
    if (e.key !== 'Tab') return;
    // Sin elementos enfocables no hay a dónde mover el foco (evita un error al pulsar Tab).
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

  function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function openMenu() {
    if (isAnimating) return;
    lastFocusedElement = document.activeElement;
    // 1) Mostrar el contenedor (el panel sigue fuera de la pantalla, a la derecha).
    sideMenu.hidden = false;
    // 2) Leer offsetWidth obliga al navegador a calcular la posición inicial (fuera de la
    //    pantalla); recién entonces se pone .is-open y la transición del CSS sí se ve.
    //    (No se usa requestAnimationFrame: no corre si la pestaña está en segundo plano.)
    void (panel || sideMenu).offsetWidth;
    sideMenu.classList.add('is-open');
    menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.setAttribute('aria-label', 'Cerrar menú lateral');
    getFocusableElements();
    document.addEventListener('keydown', trapFocus);
    document.body.style.overflow = 'hidden';
    // Foco al primer elemento enfocable del menú
    setTimeout(() => {
      if (focusableElements.length > 0) focusableElements[0].focus();
    }, 50);
  }

  function closeMenu() {
    if (isAnimating) return;

    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Abrir menú lateral');
    document.removeEventListener('keydown', trapFocus);
    document.body.style.overflow = '';

    // Quitar .is-open arranca la salida del panel hacia la derecha (transición del CSS).
    sideMenu.classList.remove('is-open');

    function finishClose() {
      isAnimating = false;
      sideMenu.hidden = true;
      if (lastFocusedElement) lastFocusedElement.focus();
    }

    if (prefersReducedMotion() || !panel) {
      // Sin animación («reducir movimiento»): ocultar enseguida.
      finishClose();
      return;
    }

    // Con animación: ocultar el contenedor cuando el panel termina de salir.
    isAnimating = true;

    function onTransitionEnd(e) {
      if (e.target !== panel || e.propertyName !== 'transform') return;
      panel.removeEventListener('transitionend', onTransitionEnd);
      clearTimeout(transitionTimeout);
      finishClose();
    }

    // Respaldo por si «transitionend» no llega: 0,1 s de retraso + 0,5 s de salida + margen.
    const transitionTimeout = setTimeout(() => {
      panel.removeEventListener('transitionend', onTransitionEnd);
      finishClose();
    }, 700);

    panel.addEventListener('transitionend', onTransitionEnd);
  }

  if (menuBtn && sideMenu) {
    menuBtn.addEventListener('click', () => {
      if (sideMenu.hidden) openMenu();
      else closeMenu();
    });

    if (closeBtn) closeBtn.addEventListener('click', closeMenu);
    if (backdrop) backdrop.addEventListener('click', closeMenu);

    // Cerrar con tecla Esc
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !sideMenu.hidden) {
        closeMenu();
      }
    });

    // Cerrar al hacer clic en un enlace del menú (en móvil)
    menuLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 992) closeMenu();
      });
    });
  }

  // ---------- 3. Botón volver arriba ----------
  const scrollTopBtn = $('.scroll-top');
  let scrollTimer = null;

  function toggleScrollTop() {
    if (!scrollTopBtn) return;
    if (window.scrollY > 300) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  }

  // Scroll suave al hacer clic
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Throttle del scroll para rendimiento
  window.addEventListener('scroll', () => {
    if (scrollTimer) return;
    scrollTimer = setTimeout(() => {
      toggleScrollTop();
      scrollTimer = null;
    }, 100);
  }, { passive: true });

  // Comprobación inicial
  toggleScrollTop();

  // ---------- 4. Respetar "reducir movimiento" ----------
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (prefersReduced.matches) {
    document.documentElement.style.setProperty('--transition-fast', '0.01ms');
    document.documentElement.style.setProperty('--transition-base', '0.01ms');
    document.documentElement.style.setProperty('--transition-slow', '0.01ms');
  }

})();