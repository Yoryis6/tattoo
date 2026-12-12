# Arquitectura del sistema — «tatoo» (nombre provisional)

Resumen corto para orientarse. La fuente completa y obligatoria es `CLAUDE.md` (y su copia `AGENTS.md`); si algo de aquí no coincide, manda `CLAUDE.md`.

## Qué es
Sitio web del estudio de tatuajes en casa de una artista de Barranquilla: muestra sus trabajos, servicios, precios y blog, y recibe pedidos de cita de personas mayores de 18 años. El diseño reproduce la plantilla DarkInk con código propio (`docs/referencia-diseno.md`).

## Cómo está hecho
- Stack: HTML/CSS estático + JavaScript propio, Cloudflare Pages, Supabase (datos, cuentas y fotos) y Brevo (avisos por correo).
- Páginas públicas: `index.html`, `sobre-mi.html`, `servicios.html`, `galeria.html`, `blog.html`, `entrada.html`, `cita.html`, `precios.html`, `preguntas.html`, `contacto.html`, `privacidad.html`, `404.html`. Privada: `panel.html` (`/panel`, con sesión + RLS).
- Código propio: `public/js/` · Estilos: `public/css/` · Fuentes: `public/fonts/` · Imágenes: `public/img/` · Datos públicos: `public/data/`.
- Archivos que no se editan a mano: `dist/`, las migraciones ya aplicadas, `codigo plantilla.md` y las fuentes de `public/fonts/` (los mismos de `.claude/hooks/proteger.py`).

## Publicación
`bash scripts/build-site.sh` arma `dist/`; Cloudflare Pages publica solo cada envío a `main`. GitHub Actions: `mantenimiento.yml` (revisiones automáticas, ver `docs/mantenimiento.md`).

## Datos (Supabase)
- Tablas principales (se crean en la Fase 3): `citas` (pedidos de cita; el visitante solo puede enviar), `mensajes` (contacto; el visitante solo puede enviar), `galeria` (fotos publicadas; lectura pública), `blog` (entradas publicadas; lectura pública), `registro_cambios` (qué hizo quién en el panel). Fotos de referencia de clientes en un depósito **privado**; fotos de la galería y del blog en uno público.
- Roles de usuario: visitante (sin sesión) y artista/administradora (cuenta creada a mano en Supabase, sin registro libre).
- Seguridad: RLS en todas las tablas; pruebas en `supabase/tests/permisos.sql`.
- Migraciones en `supabase/migrations/` (una nueva por cada cambio; las aplicadas no se tocan).
