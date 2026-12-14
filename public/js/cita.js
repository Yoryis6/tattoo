/* ============================================================
   CITA.JS — Formulario «Pide tu cita» (solo en cita.html)
   Reglas de negocio (CLAUDE.md, sección 2):
   - Solo mayores de 18 años: se calcula la edad con la fecha de nacimiento
     y además se exige la casilla «Confirmo que soy mayor de 18 años».
   - Casilla obligatoria de tratamiento de datos (Ley 1581 de 2012).
   - Foto de referencia opcional: JPG, PNG o WebP, máximo 5 MB.
   Esto es la primera revisión, en el navegador. El servidor (Supabase, Fase 3)
   vuelve a revisar todo y rechaza a menores o envíos sin las casillas.
   Necesita app.js (window.tattooFormularios), que se carga antes.
   ============================================================ */

(function () {
  'use strict';

  const form = document.getElementById('form-cita');
  const ayuda = window.tattooFormularios;
  if (!form || !ayuda) return;

  const ponerError = ayuda.ponerError;
  const estado = form.querySelector('.formulario__estado');
  const boton = form.querySelector('button[type="submit"]');

  const EDAD_MINIMA = 18;
  const EDAD_MAXIMA = 100;
  const TIPOS_FOTO = ['image/jpeg', 'image/png', 'image/webp'];
  const TAMANO_MAXIMO = 5 * 1024 * 1024; // 5 MB

  // Fecha de hoy en formato AAAA-MM-DD según la hora del teléfono o computador.
  function hoyTexto() {
    const hoy = new Date();
    const mes = String(hoy.getMonth() + 1).padStart(2, '0');
    const dia = String(hoy.getDate()).padStart(2, '0');
    return hoy.getFullYear() + '-' + mes + '-' + dia;
  }

  // Edad cumplida a hoy; null si la fecha no es válida.
  function calcularEdad(texto) {
    const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(texto);
    if (!partes) return null;
    const anio = Number(partes[1]);
    const mes = Number(partes[2]);
    const dia = Number(partes[3]);
    const nacimiento = new Date(anio, mes - 1, dia);
    // Descarta fechas imposibles (por ejemplo 31 de febrero).
    if (nacimiento.getFullYear() !== anio || nacimiento.getMonth() !== mes - 1 || nacimiento.getDate() !== dia) {
      return null;
    }
    const hoy = new Date();
    let edad = hoy.getFullYear() - anio;
    const yaCumplio = (hoy.getMonth() + 1 > mes) || (hoy.getMonth() + 1 === mes && hoy.getDate() >= dia);
    if (!yaCumplio) edad -= 1;
    return edad;
  }

  // Límites del calendario: nacimiento hasta hoy; fecha preferida desde hoy.
  const hoy = hoyTexto();
  form.elements.nacimiento.max = hoy;
  form.elements.preferida.min = hoy;

  function validar() {
    const el = form.elements;
    const errores = [];

    function revisar(control, mensaje) {
      ponerError(control, mensaje);
      if (mensaje) errores.push(control);
    }

    const nombre = el.nombre.value.trim();
    revisar(el.nombre, nombre.length < 2 ? 'Escribe tu nombre.' : '');

    const celular = el.celular.value.trim();
    revisar(el.celular, !ayuda.telefonoValido.test(celular)
      ? 'Escribe tu número de celular o WhatsApp (solo números; puedes usar +, espacios o guiones).' : '');

    const correo = el.correo.value.trim();
    revisar(el.correo, !ayuda.correoValido.test(correo)
      ? 'Escribe un correo válido, por ejemplo nombre@correo.com.' : '');

    const edad = calcularEdad(el.nacimiento.value);
    let msgEdad = '';
    if (edad === null) msgEdad = 'Escribe tu fecha de nacimiento.';
    else if (edad < 0 || edad > EDAD_MAXIMA) msgEdad = 'Revisa tu fecha de nacimiento.';
    else if (edad < EDAD_MINIMA) msgEdad = 'Lo sentimos: solo atendemos a mayores de 18 años.';
    revisar(el.nacimiento, msgEdad);

    revisar(el.servicio, el.servicio.value === '' ? 'Elige el servicio que te interesa.' : '');

    const zona = el.zona.value.trim();
    revisar(el.zona, zona.length < 2 ? 'Dinos en qué parte del cuerpo lo quieres.' : '');

    revisar(el.tamano, el.tamano.value === '' ? 'Elige un tamaño aproximado.' : '');

    const preferida = el.preferida.value;
    revisar(el.preferida, preferida !== '' && preferida < hoy ? 'La fecha preferida no puede ser anterior a hoy.' : '');

    const idea = el.idea.value.trim();
    revisar(el.idea, idea.length < 10 ? 'Cuéntanos tu idea con un poco más de detalle (mínimo 10 letras).' : '');

    const archivo = el.referencia.files && el.referencia.files[0];
    let msgFoto = '';
    if (archivo) {
      if (TIPOS_FOTO.indexOf(archivo.type) === -1) msgFoto = 'La foto debe ser JPG, PNG o WebP.';
      else if (archivo.size > TAMANO_MAXIMO) msgFoto = 'La foto pesa más de 5 MB. Elige una más liviana.';
    }
    revisar(el.referencia, msgFoto);

    revisar(el.mayor, el.mayor.checked ? '' : 'Debes confirmar que eres mayor de 18 años.');
    revisar(el.datos, el.datos.checked ? '' : 'Debes autorizar el tratamiento de tus datos para enviar la solicitud.');

    return errores;
  }

  // Revisión inmediata de la foto al elegirla (para no esperar al envío).
  form.elements.referencia.addEventListener('change', function () {
    const archivo = this.files && this.files[0];
    let mensaje = '';
    if (archivo && TIPOS_FOTO.indexOf(archivo.type) === -1) mensaje = 'La foto debe ser JPG, PNG o WebP.';
    else if (archivo && archivo.size > TAMANO_MAXIMO) mensaje = 'La foto pesa más de 5 MB. Elige una más liviana.';
    ponerError(this, mensaje);
    if (mensaje) this.value = '';
  });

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
    estado.textContent = 'Todo está en orden. El envío de solicitudes se activa muy pronto; mientras tanto, tus datos no se guardan ni se envían.';
    setTimeout(function () { boton.disabled = false; }, 1500);
  });
})();
