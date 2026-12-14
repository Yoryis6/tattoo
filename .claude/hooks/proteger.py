"""Impide que Claude Code lea o cambie archivos delicados, o edite a mano los que se generan solos.

Claude Code ejecuta este script antes de cada lectura o cambio de archivo (ver
.claude/settings.json) y le pasa por la entrada estándar un JSON con el nombre de la
herramienta y la ruta del archivo. Si la acción está prohibida, el script responde con el
código 2 y el motivo: Claude Code la cancela y le muestra el motivo a Claude para que lo
haga por el camino correcto.

Dos niveles de protección:
  1. SECRETOS: no se pueden ni LEER ni CAMBIAR. Son los .env (menos .env.example) y
     CUENTAS*.md, el archivo personal del usuario con cuentas y contraseñas. También se
     bloquean las búsquedas (Grep) sobre ellos y los comandos de terminal (Bash o
     PowerShell) que los nombran.
  2. PROTEGIDOS: se pueden leer, pero no cambiar a mano. Son dist/ y build/ (se generan al
     compilar), las migraciones ya existentes (se crea una nueva) y lo que se agregue en las
     listas ARCHIVOS y PATRONES de abajo.

CÓMO ADAPTARLO A CADA PROYECTO: completar ARCHIVOS y PATRONES con lo que no se edita a mano
(páginas exportadas, archivos que arma un script, documentos internos, logos originales…).
"""
import json
import os
import re
import sys

# Herramientas de solo lectura (las demás que disparan esta regla escriben el archivo).
HERRAMIENTAS_LECTURA = {"Read", "Grep"}

# Carpetas de migraciones (en inglés o en español, según el proyecto).
CARPETAS_MIGRACIONES = ("supabase/migrations/", "supabase/migraciones/")

# Archivos concretos que no se editan a mano (ruta desde la raíz, en minúsculas) → motivo.
# Ejemplos de otros proyectos:
#   "index.html": "Viene de Wix; los textos van en scripts/textos_sitio.py.",
#   "404.html": "No se modifica (decisión del usuario).",
ARCHIVOS = {
    "codigo plantilla.md": ("Copia del marco de la página de TemplateMonster guardada por el usuario como "
                            "referencia; no se edita ni se sube al repositorio. El diseño está en "
                            "docs/referencia-diseno.md."),
}

# Grupos de archivos que no se editan a mano (expresión regular sobre la ruta en minúsculas).
# Ejemplos:
#   (r"logos/.*", "Originales del logo; las versiones optimizadas están en public/img/."),
#   (r".*\.docx", "Documentos internos; no se modifican sin pedido del usuario."),
PATRONES = [
    (r"public/fonts/.*\.(woff2?|ttf|otf)",
     "Archivos de fuentes con licencia OFL: se reemplazan por una versión nueva, no se editan."),
    (r"originales/.*",
     "Fotos y logos originales que entrega la artista; las versiones optimizadas van en public/img/."),
]


def motivo_secreto(base):
    """Archivos que Claude no puede ni leer ni cambiar (contraseñas y claves)."""
    if base.startswith("cuentas") and base.endswith(".md"):
        return ("CUENTAS*.md es el archivo personal del usuario con cuentas y contraseñas. "
                "Claude nunca lo abre, lo lee, lo copia ni lo cambia.")
    if base == ".env" or (base.startswith(".env.") and base != ".env.example"):
        return "Los archivos .env guardan claves: no se leen ni se cambian desde Claude."
    return None


def motivo_proteccion(rel_path, project_dir):
    """Archivos que se pueden leer pero no cambiar a mano."""
    name = rel_path.lower()

    if name.startswith(("dist/", "build/")):
        return "Esa carpeta se genera al compilar: cambia el archivo original y vuelve a compilar."
    if name.startswith(CARPETAS_MIGRACIONES) and os.path.exists(os.path.join(project_dir, rel_path)):
        return (f"{rel_path} ya existe y probablemente ya se aplicó en la base de datos. "
                "No se cambia: crea una migración nueva y suma su prueba en supabase/tests/permisos.sql.")
    if name in ARCHIVOS:
        return f"{rel_path}: {ARCHIVOS[name]}"
    for patron, motivo in PATRONES:
        if re.fullmatch(patron, name):
            return f"{rel_path}: {motivo}"
    return None


def reason_for(rel_path, project_dir, es_lectura):
    secreto = motivo_secreto(os.path.basename(rel_path.lower()))
    if secreto:
        return secreto
    if es_lectura:
        return None  # Lo demás se puede leer; solo se bloquea al cambiarlo.
    return motivo_proteccion(rel_path, project_dir)


# Comandos de terminal (Bash o PowerShell) que nombran un archivo secreto. Se bloquean porque
# un «cat .env» o un «Get-Content CUENTAS.md» mostraría las claves aunque Read esté bloqueado
# (corrección de la auditoría del 2026-12-14). .env.example sí se permite: no tiene claves.
SECRETO_EN_COMANDO = re.compile(
    r"(?<![\w.-])\.env(?!\.example\b)(?![\w-])"   # .env, .env.local, .env.production…
    r"|cuentas[^\s'\"/\\]*\.md",                  # CUENTAS.md, cuentas-banco.md…
    re.IGNORECASE,
)


def revisar_comando(comando):
    """Devuelve el motivo si un comando de terminal toca un archivo secreto."""
    if SECRETO_EN_COMANDO.search(comando or ""):
        return ("El comando nombra un archivo secreto (.env o CUENTAS*.md). Claude no lo lee, "
                "no lo copia ni lo cambia, tampoco desde la terminal.")
    return None


def main():
    try:
        # Se quita un posible BOM al inicio (algunos shells de Windows lo agregan).
        data = json.loads(sys.stdin.read().lstrip("﻿"))
    except ValueError:
        return 0
    tool_name = data.get("tool_name") or ""
    tool_input = data.get("tool_input") or {}

    # Terminal: se revisa el texto del comando.
    if tool_name in ("Bash", "PowerShell"):
        reason = revisar_comando(tool_input.get("command"))
        if reason:
            print("BLOQUEADO: " + reason, file=sys.stderr)
            return 2
        return 0

    # Búsqueda (Grep): se revisa el filtro de archivos además de la ruta.
    if tool_name == "Grep":
        reason = revisar_comando(tool_input.get("glob"))
        if reason:
            print("BLOQUEADO: " + reason, file=sys.stderr)
            return 2

    path = tool_input.get("file_path") or tool_input.get("notebook_path") or tool_input.get("path")
    if not path:
        return 0

    es_lectura = tool_name in HERRAMIENTAS_LECTURA

    project_dir = os.environ.get("CLAUDE_PROJECT_DIR") or data.get("cwd") or os.getcwd()
    full = os.path.normpath(os.path.join(project_dir, path))
    rel_path = os.path.relpath(full, os.path.normpath(project_dir)).replace("\\", "/")
    if rel_path.startswith("../"):
        return 0  # Fuera del proyecto: no es asunto de esta regla.

    reason = reason_for(rel_path, project_dir, es_lectura)
    if reason:
        print("BLOQUEADO: " + reason, file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
