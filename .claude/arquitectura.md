# Arquitectura del sistema — «tattoo»

Resumen corto para orientarse. La fuente completa y obligatoria es `CLAUDE.md`; si algo de aquí no coincide, manda `CLAUDE.md`.

## Qué es
Sitio web de «Ink by Mery» (Tattoo), el estudio de tatuajes de Merylaura Galán en su casa del barrio San José, en Barranquilla: muestra sus trabajos, servicios, precios y blog, y recibe pedidos de cita de personas mayores de 18 años. El diseño reproduce la plantilla DarkInk con código propio (`docs/referencia-diseno.md`).

## Cómo está hecho
- Stack: HTML/CSS estático + JavaScript propio, Cloudflare Pages, Supabase (datos, cuentas y fotos) y Brevo (avisos por correo, enviados desde una función de Supabase; nunca desde el navegador).
- Páginas públicas (raíz): `index.html`, `sobre-mi.html`, `servicios.html`, `galeria.html`, `blog.html`, `entrada.html`, `cita.html`, `precios.html`, `preguntas.html`, `contacto.html`, `privacidad.html`, `consentimiento.html`, `404.html`. Ya existen las 13, con el diseño DarkInk; los formularios todavía no envían datos (se conectan a Supabase en la Fase 3).
- Páginas privadas (carpeta `panel/`, con sesión + RLS; `_headers` les pone `noindex` y `no-store`): `login.html`, `dashboard.html`, `citas.html`, `galeria.html`, `blog.html`, `personalizar.html`, `medios.html`.
- Estilos: `public/css/design-system.css` (variables, fuentes, base), `public/css/components.css` (encabezado, menú, botones, formularios, encabezado interno, servicio con ícono, foto de galería, visor, pie) y `public/css/pages/`: `index.css` (inicio), `cita.css` (Pide tu cita) e `interiores.css` (todas las demás páginas internas y la 404). Código: `public/js/app.js` (en todas las páginas: menú, encabezado al bajar, apariciones, carrusel, visor, filtros de la galería, avisos de error de formularios y formulario de contacto) y `public/js/cita.js` (solo en `cita.html`: mayoría de edad, fechas y foto de referencia). Fuentes: `public/fonts/` (con `LICENCIAS.md`). Imágenes: `public/img/` (las provisionales en `public/img/provisional/`).
- Dependencia entre scripts: `cita.js` usa `window.tattooFormularios` (`ponerError`, `correoValido`, `telefonoValido`), que crea `app.js`. Por eso, en `cita.html`, la etiqueta `<script>` de `app.js` debe ir antes que la de `cita.js` (las dos con `defer`, que respeta ese orden); si se invierte, el formulario de cita deja de validar.
- Archivos que no se editan a mano: `dist/`, las migraciones ya aplicadas, `codigo plantilla.md`, los archivos de fuentes y `originales/` (los mismos de `.claude/hooks/proteger.py`).

## Publicación
`bash scripts/build-site.sh` arma `dist/` (páginas de la raíz, `panel/`, `public/`, `_headers`, `robots.txt`, `.well-known/`); Cloudflare Pages publica solo cada envío a `main`. Mientras no haya dominio, el sitio de pruebas está en **Vercel** (proyecto `tattoo`, publica cada envío a `main`; usa `vercel.json`, copia de `_headers` con `noindex` en todo el sitio). Nadie sube directo a `main`: `.githooks/pre-push` lo bloquea en el PC (activar con `git config core.hooksPath .githooks`); los cambios entran por pull request. GitHub Actions: `mantenimiento.yml` (revisiones automáticas, ver `docs/mantenimiento.md`). No debe haber `package.json` en la raíz sin un comando `build`: el mantenimiento lo usaría en lugar de `build-site.sh`.

## Datos (Supabase) — se crean en la Fase 3
- Tablas: `citas` y `mensajes` (el visitante solo puede enviar; cada mensaje nuevo le llega por correo a la artista con Brevo), `galeria` y `blog` (lectura pública solo de lo publicado), `configuracion` (textos, colores, fondos y datos generales del panel «Personalizar sitio»), `admins` (quién puede escribir desde el panel), `registro_cambios`.
- Almacenamiento: fotos de referencia de clientes en un depósito **privado** (enlaces temporales firmados); fotos de galería, blog y fondos en uno público. JPG/PNG/WebP, máx. 5 MB, validado en el navegador y en Supabase.
- Roles: visitante (sin sesión) y artista/administradora (entra solo por enlace mágico, `shouldCreateUser: false`, registro público desactivado). La escritura exige que `auth.uid()` esté en `admins`.
- Seguridad: RLS en todas las tablas; pruebas en `supabase/tests/permisos.sql`.
- Migraciones en `supabase/migrations/` (una nueva por cada cambio; las aplicadas no se tocan).
