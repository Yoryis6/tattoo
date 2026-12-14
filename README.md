# tattoo (nombre provisional)

Sitio web de un estudio de tatuajes en casa en Barranquilla (Colombia): galería de trabajos, servicios (tatuaje, maquillaje permanente, cubrir tatuajes, diseño a medida y borrado), precios, blog y pedidos de cita para mayores de 18 años. Diseño basado en la plantilla DarkInk, reconstruido con código propio (ver `docs/referencia-diseno.md`).

## Estructura

| Carpeta o archivo | Para qué sirve |
|---|---|
| `*.html` (raíz) | Páginas del sitio |
| `public/js/`, `public/css/`, `public/img/`, `public/data/` | Código, estilos, imágenes y datos públicos |
| `scripts/build-site.sh` | Arma la carpeta `dist/` que publica Cloudflare Pages |
| `supabase/migrations/` | Cambios de la base de datos, en orden |
| `supabase/tests/permisos.sql` | Ataques simulados a la base de datos |
| `tests/` | Pruebas automáticas de Python |
| `docs/` | Mantenimiento, pruebas de seguridad y ficha del diseño (`referencia-diseno.md`) |
| `_headers`, `_redirects`, `robots.txt` | Seguridad, redirecciones y buscadores |
| `CLAUDE.md` / `AGENTS.md` | Reglas para Claude Code y Codex |
| `.claude/` | Protecciones y habilidades de Claude Code |
| `.github/` | Mantenimiento automático y Dependabot |
