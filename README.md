# tatoo (nombre provisional)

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

## Herramientas para desarrollar

Claude Code usa **serena** para buscar funciones y referencias en el código. Primero instala los requisitos (`uv` para serena y git, y Node.js para `npx`), en cualquier ventana de PowerShell:

```powershell
winget install --id astral-sh.uv -e
winget install --id OpenJS.NodeJS.LTS -e
```

Cierra y vuelve a abrir PowerShell, y luego instala serena:

```powershell
uv tool install -p 3.13 serena-agent==2.1.0
uv tool update-shell
```

Si en `/mcp` aparecen como fallidos `serena` o `git`, cierra VS Code por completo y ábrelo otra vez; no basta con recargar la ventana (comando «Developer: Reload Window»). Así toma la carpeta nueva del PATH.
