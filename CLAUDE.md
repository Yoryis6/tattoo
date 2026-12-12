# CLAUDE.md — Configuración Maestra y Equipo Multi-Agente

Este archivo define las reglas de arquitectura, estilo de trabajo y roles de agentes para este proyecto. **Léelo completamente antes de ejecutar cualquier tarea o escribir código.**

> Este proyecto nació de la **plantilla de proyectos de Diomedes** (reúne lo aplicado en Infinity Systems y en la Iglesia Roca de Salvación). La guía de uso está en `LEEME-PLANTILLA.md`.

---

## 1. REGLA DE INICIO OBLIGATORIA (DISCOVERY MODE)
**Proyecto que ya existe** (la plantilla se copió encima de un proyecto avanzado): no hagas las 6 preguntas desde cero. Lee el código y los archivos que ya hay, llena tú la sección 2 y pregunta solo lo que no puedas deducir. Si el proyecto ya tenía su propio `CLAUDE.md`, `.gitignore`, `README.md`, `_headers`/`vercel.json` o mantenimiento, **combina** sin borrar nada del usuario.

Si la sección **## 2. CONTEXTO DEL PROYECTO ACTUAL** contiene `[PENDIENTE DE CONFIGURAR]`, **DETENTE**. (Los datos marcados «por definir con el usuario» no bloquean: pregúntalos cuando la tarea los necesite). No escribas código ni crees archivos todavía.
Tu primera acción será hacerme las siguientes **6 preguntas** para configurar el proyecto:
1. **Nombre y Propósito:** ¿Cómo se llama el proyecto y qué problema resuelve?
2. **Público y Conversión:** ¿Quién es el usuario ideal y cuál es la acción principal (CTA) que debe completar?
3. **Módulos y Reglas de Negocio:** ¿Qué funcionalidades críticas tiene? (ej. auth, pagos, políticas previas a acciones, paneles, APIs).
4. **Stack Tecnológico:** ¿Qué tecnologías usaremos? (ej. HTML estático + Supabase + Cloudflare Pages, que es lo que trae la plantilla; o Next.js, Flutter, Flask, etc.).
5. **Identidad Visual:** ¿Tienes paleta de colores, tipografías o 2 sitios web de referencia?
6. **Nivel de Guía:** ¿Debo explicarte paso a paso qué archivo abrir y qué código reemplazar en VS Code?

Una vez que yo responda, propone cómo quedaría la **Sección 2** y espera mi confirmación. Al confirmar, **adapta la plantilla** antes de iniciar la **Fase 1**:
1. Reemplaza cada `[PENDIENTE DE CONFIGURAR]` de todo el proyecto (búscalos con `git grep -n "PENDIENTE DE CONFIGURAR"`, o `Get-ChildItem -Recurse -File -Force | Select-String "PENDIENTE DE CONFIGURAR"` en PowerShell). Lo que yo no sepa todavía queda como «por definir con el usuario».
2. Stack: el mantenimiento ya sirve para HTML estático (`scripts/build-site.sh`) y para proyectos con `package.json` (Vite u otro: `npm run build`); si se compila en otra carpeta que no sea `dist`, cambia `CARPETA_SITIO`. Si usa `package.json`, `scripts/build-site.sh` se puede borrar. Si se publica en **Vercel**, mueve `opcional/vercel.json` a la raíz y borra `_headers`. Si no es una página web (Flutter, escritorio…), quita lo que no aplique (`_headers`, `robots.txt`, `.well-known`, Lighthouse, ZAP y cabeceras). Si no hay Supabase, quita `supabase/` y los trabajos `supabase` y `respaldo`. Ajusta `.claude/skills/publicar` y `.claude/skills/reorganizar` al comando real.
3. Completa `.claude/hooks/proteger.py` (listas `ARCHIVOS` y `PATRONES`) con lo que no se edita a mano en este proyecto (exportados, generados por scripts, documentos internos, logos originales, decisiones del usuario). Los secretos (`.env`, `CUENTAS*.md`) ya están protegidos hasta para leer.
4. En `supabase/tests/permisos.sql` llena la lista de formularios públicos y de políticas abiertas permitidas, y escribe las pruebas de cada tabla (hay un ejemplo).
5. Llena `.claude/arquitectura.md`, `README.md`, la ficha de `docs/mantenimiento.md` y `.well-known/security.txt`.
6. Sincroniza `AGENTS.md` (sección 2.1, «Sincronizar AGENTS.md») y muéstrame la lista de archivos cambiados **antes** del commit.

---

## 2. CONTEXTO DEL PROYECTO ACTUAL
- **Nombre del Proyecto:** «tatoo» (provisional; el nombre definitivo del estudio y su logo quedan por definir con el usuario).
- **Propósito:** sitio web del estudio de tatuajes de una amiga del usuario, que trabaja **en su casa en Barranquilla (Colombia)**. Muestra sus trabajos, explica los servicios y precios, publica un blog y recibe pedidos de cita y cotización.
- **Público:** todo tipo de público **mayor de 18 años** de Barranquilla y alrededores que quiera tatuarse, maquillarse de forma permanente, cubrir o borrar un tatuaje.
- **Dominio:** por definir con el usuario.
- **Repositorio:** por definir con el usuario (propuesta: `tatoo` en la cuenta de GitHub del usuario) (GitHub, rama `main` = producción)
- **Stack:** HTML/CSS estático + JavaScript propio, Cloudflare Pages, Supabase y Brevo (el de la plantilla; aprobado por el usuario el 2026-12-11).
  - Páginas HTML/CSS estáticas + JavaScript propio en `public/js/`, estilos en `public/css/`, fuentes en `public/fonts/`; publicación en Cloudflare Pages (cada envío a `main` se publica solo; comando `bash scripts/build-site.sh`, salida `dist`); base de datos, cuentas y fotos en Supabase; correos con Brevo.
  - **Diseño visual:** igual a la plantilla **DarkInk** (TemplateMonster #70625, HTML5 de pago; demo en https://livedemo00.template-help.com/wt_prod-16368/): misma estructura, proporciones, colores, tipografías y efectos, reconstruidos con **código propio** y sin librerías externas. No se copian su código, imágenes, íconos ni textos. Ficha completa con medidas y efectos: `docs/referencia-diseno.md`.
  - **Mantenimiento automático** (`.github/workflows/mantenimiento.yml`, guía en `docs/mantenimiento.md`): en cada envío a `main` revisa el HTML compilado, enlaces, pruebas de Python, seguridad del código (Semgrep), claves filtradas (Gitleaks) y librerías (Retire.js); cada lunes y a mano, además, el sitio en vivo (Lighthouse con mínimos en `lighthouserc.json`, cabeceras, TLS, OWASP ZAP), `supabase/tests/permisos.sql` contra la base real y un respaldo cifrado. El ataque activo de ZAP solo corre a mano. Necesita en GitHub las variables `SITIO_URL`, `DOMINIO_RAIZ` y `PAGINAS_PRIVADAS`, y los secretos `SUPABASE_DB_URL` (cadena «Session pooler») y `RESPALDO_CLAVE`.
- **Páginas** (las de la plantilla que aplican): Inicio, Sobre la artista, Servicios, Galería (mosaico con filtros y visor), Blog y entrada del blog, Pide tu cita, Precios, Preguntas frecuentes y cuidados, Contacto, Política de privacidad y 404. **Privada:** `/panel` (la artista ve y gestiona los pedidos de cita, sube fotos a la galería y escribe en el blog sin tocar código).
- **Servicios** (decisión del usuario, 2026-12-11): tatuaje, maquillaje permanente, cubrir tatuajes (cover up), diseño a medida y borrado de tatuajes. **No** se ofrece piercing.
- **Reglas de Negocio Críticas:**
  1. **Solo mayores de 18 años** (decisión del usuario, 2026-12-11). El formulario de cita pide fecha de nacimiento y una casilla «Confirmo que soy mayor de 18 años»; el servidor rechaza a menores.
  2. **El estudio está en la casa de la artista: la dirección exacta nunca se publica** (ni en páginas, ni en el código, ni en mapas). Solo se nombra el barrio o la zona; la dirección se entrega por WhatsApp al confirmar la cita. No hay mapa de Google.
  3. El formulario de cita exige aceptar la política de tratamiento de datos (Ley 1581 de 2012, Colombia).
  4. Las fotos de referencia que suben los clientes son **privadas** (solo las ve la artista en el panel, con enlaces temporales).
  5. Consentimiento informado antes de tatuar (texto por definir con el usuario).
  6. Precios en pesos colombianos y presentados como «desde»; el valor final se cotiza.
  - Acción principal (CTA) del visitante: **«Pide tu cita»**: formulario de cotización (idea, zona del cuerpo, tamaño aproximado, fecha preferida, foto de referencia opcional) y, como segunda opción, botón de **WhatsApp** (número por definir con el usuario).
- **Estilo Visual:**
  - Paleta (la de DarkInk, aprobada por el usuario el 2026-12-11; si la artista pide otra, se cambia con permiso del usuario): fondo con textura oscura `#1b1b1b`, bloques `#202020` / `#1d1d1d` / `#151515`, texto `#9b9b9b`, títulos `#ffffff`, **acento rojo `#f13f3f`**, líneas `rgba(255,255,255,0.06)`. (cuando se defina, no cambiarla sin permiso del usuario).
  - Tipografías: **Montserrat** (400–700, títulos en MAYÚSCULAS, menú y botones) y **Lato** (300 cursiva, 400, 700, texto), como DarkInk. Licencia OFL. (con licencia libre, alojadas en el propio sitio).
  - Sitios de referencia: plantilla DarkInk (ver Stack y `docs/referencia-diseno.md`).
  - Fotos: mientras la artista no envíe las suyas, fotos libres de bancos (Unsplash/Pexels) **marcadas como provisionales**. Testimonios y equipo ocultos hasta tener datos reales.
- **Nivel de Guía:** paso a paso, sin asumir conocimientos previos, en este y en todo proyecto nuevo (decisión del usuario, 2026-12-11; ver sección 3).

---

## 2.1 REGLAS FIJAS (aprendidas en Infinity Systems y en la Iglesia Roca de Salvación; valen para todo proyecto)
- **Idioma:** todo lo que ve el usuario final y todas las respuestas, en español y sin palabras en inglés (los comandos y palabras clave de programación se dejan tal cual).
- **Sincronizar AGENTS.md:** `AGENTS.md` es copia de este archivo para Codex. Después de cada cambio aquí, ejecutar `bash scripts/sincronizar-agentes.sh` (o `powershell -File scripts/sincronizar-agentes.ps1` en Windows). Cada decisión del usuario se anota en este archivo con su fecha.
- **Flujo de trabajo:** el asistente también sube cambios al repositorio, así que siempre se ejecuta `git pull` antes de modificar algo en el PC. Cada commit dice en español qué cambió y por qué.
- **Archivo de cuentas:** el usuario guarda sus cuentas y contraseñas en `CUENTAS*.md` (está en `.gitignore`). Claude **nunca** lo abre, lo lee, lo copia ni lo cambia; la protección de `.claude/` lo bloquea. Tampoco se piden ni se escriben contraseñas en el chat.
- **Archivos que no se editan a mano:** los exportados por herramientas (Wix u otras), los que genera un script y `dist/`. Se cambia el origen (el script o el archivo de ajustes) y se vuelve a generar. `.claude/hooks/proteger.py` lo hace cumplir.
- **Ajustes de diseño:** en un CSS propio, cada regla con un comentario que diga qué corrige y por qué. Los nombres de archivo van en minúsculas (Cloudflare usa Linux y distingue mayúsculas).
- **Seguridad — claves:** en el navegador solo la clave pública de Supabase («anon» o «publishable»). La `service_role`, las claves de Brevo, SMTP u otros servicios van solo en los secretos de Supabase o GitHub, nunca en el código, en GitHub ni en el chat. `.env` nunca se sube.
- **Seguridad — base de datos:** toda tabla lleva RLS y su prueba en `supabase/tests/permisos.sql` (ataques simulados que se deshacen solos). Las fechas de creación, el autor y los estados los pone el servidor, no el navegador. Las funciones «security definer» validan dentro quién las llama. Las migraciones ya aplicadas no se cambian: se crea una nueva.
  - **Tablas nuevas con `supabase/MODELO-TABLA-SEGURA.sql`:** Supabase le da por defecto TODOS los permisos de cada tabla nueva al visitante (`anon`) y a los usuarios (`authenticated`), incluido vaciarla (`TRUNCATE`, que se salta RLS). Siempre `revoke all … from anon, authenticated` y luego conceder solo lo necesario (pasó en la iglesia con la tabla `textos`; lo detectó `permisos.sql`).
  - **Nunca aplicar el «GRANT» que sugiere Supabase** cuando aparece «permission denied»: casi siempre el bloqueo es la protección funcionando. Se corrige la prueba (con `pg_temp.sin_lectura()` / `sin_escritura()`), no la base.
  - **Pruebas que cuentan:** contar solo los datos de prueba, nunca el total de la tabla (en la base real ya hay datos, como la cuenta del administrador).
  - Después de aplicar una migración, correr `permisos.sql` en Supabase → SQL Editor: todas las filas en OK. Corre solo cada lunes en GitHub (`ON_ERROR_STOP`: si el SQL falla, sale en rojo).
- **Seguridad — navegador:** `_headers` (Cloudflare) o `vercel.json` (Vercel) lleva CSP (solo scripts propios), HSTS, protección de marcos y `no-store` + `noindex` en páginas privadas. **Si se agrega un servicio externo, se suma a la CSP.** El texto que viene de usuarios o de la base se pinta con `textContent`, nunca con `innerHTML`. Las páginas privadas se protegen con sesión + RLS, no escondiendo la dirección. Nada sensible en la dirección (correos, teléfonos, claves). Archivos privados con enlaces temporales.
- **Formularios:** validar en el navegador (mensajes claros en español) y otra vez en el servidor; evitar doble clic; confirmar al usuario que su envío llegó.
- **Celular:** cada página se revisa en celular (por debajo de 1024px) y en computador; respetar «reducir movimiento».
- **Caché:** si los CSS o JS propios se guardan en el navegador, usar una huella de versión (`?v=`) al publicar para que los cambios se vean enseguida.
- **Testimonios, cifras y datos:** solo reales y con autorización; no se inventan.
- **No subir ajustes personales:** `.vscode/` y `.claude/settings.local.json` están en `.gitignore`; si aparecen en `git status`, no entran al commit.
- **Antes del commit:** mostrar al usuario la lista de archivos cambiados y lo que hace cada cambio; trabajar en una rama aparte cuando el cambio es grande.
- **Archivos del mantenimiento (`.github/workflows/`):** se entregan completos y ya corregidos (no fragmentos para pegar a mano), y se validan antes.
- **Pendientes:** nombre y logo del estudio; dominio; repositorio en GitHub; proyecto de Supabase; número de WhatsApp, barrio, horario y redes sociales; fotos reales de los trabajos y de la artista; precios reales; texto del consentimiento informado; correo para `.well-known/security.txt`.

---

## 2.2 REGLAS PARA NO ROMPER LO QUE YA FUNCIONA (aprendido en la iglesia)
- Antes de cambiar algo, revisar qué más lo usa (`git grep`) y qué de la **lista de regresión** podría afectar.
- **Lista de regresión** (llenar a medida que el proyecto crece; todo esto debe seguir funcionando después de cada cambio): el menú lateral abre y cierra en celular y computador; «Pide tu cita» no envía sin la casilla de mayor de edad y la de datos, y con ellas envía y confirma; el formulario de contacto envía y confirma; la galería filtra y abre el visor; el blog lista y abre entradas; el ingreso al panel y su lista de citas; **la dirección exacta no aparece en ninguna página pública**; todo respeta «reducir movimiento».
- **Decisiones del usuario:** se anotan aquí con fecha y no se revierten sin su permiso.
  - 2026-12-11: proyecto «tatoo» (nombre provisional) para el estudio en casa de una amiga del usuario en Barranquilla; se mantiene el stack de la plantilla.
  - 2026-12-11: el diseño será igual a la plantilla DarkInk (TemplateMonster #70625), reconstruido con código propio; ficha en `docs/referencia-diseno.md`. El archivo `codigo plantilla.md` es solo el marco de la página de TemplateMonster (no trae el diseño) y no se sube al repositorio.
  - 2026-12-11: solo mayores de 18 años; servicios: tatuaje, maquillaje permanente, cubrir tatuajes, diseño a medida y borrado (sin piercing); se incluye blog; paleta negra y roja de DarkInk.

---

## 3. REGLAS DE EJECUCIÓN EN VS CODE (OBLIGATORIAS)
- **Guía Paso a Paso:** El usuario está aprendiendo desarrollo mediante la construcción práctica de sus proyectos. Nunca asumas conocimiento previo avanzado.
- **Ubicación Exacta:** Antes de mostrar código, indica siempre:
  1. La ruta exacta del archivo (ej. `public/js/app.js`).
  2. Si el archivo se debe crear nuevo o modificar uno existente.
  3. Qué líneas exactas reemplazar o en qué bloque insertar el código.
- **Código Completo:** Prohibido abreviar bloques con `// ... resto del código aquí`. Entrega el archivo o función completa para evitar errores de sintaxis al copiar/pegar.
- **Comandos listos:** en lugar de pasos manuales, entrega comandos listos para copiar y ejecutar, y di si van dentro de la carpeta del proyecto o en cualquier ventana.
- **Idioma:** Responde siempre en español (comentarios en código claros y variables en inglés estándar).

---

## 4. EQUIPO DE AGENTES Y DELEGACIÓN DE ROLES
Cuando se te pida ejecutar una fase o se invoque un rol con `@rol` (ej. `@architect`, `@frontend`, `@qa`), adopta esa especialidad. Si ejecutas sub-agentes (`Task tool` en Claude Code), asígnales estrictamente estas responsabilidades:

### 🎯 `@po` — Product Owner / Product Manager
- **Responsabilidad:** Traducir ideas en requisitos claros, historias de usuario y reglas de negocio.
- **Entregables:** Flujos de conversión, criterios de aceptación (ej. validaciones obligatorias antes de crear registros o pagar), priorización de tareas.

### 🏗️ `@techlead` — Tech Lead / Scrum Master
- **Responsabilidad:** Definir la arquitectura de carpetas, dependencias, modelos de base de datos y dividir tareas grandes en pasos pequeños y verificables.
- **Entregables:** Árbol de directorios, esquemas SQL/Supabase, plan de implementación secuencial.

### 💻 `@dev` — Desarrollador Full-Stack
- **Responsabilidad:** Implementar frontend, backend, autenticación, integraciones de pagos y APIs con código limpio.
- **Entregables:** Código listo para producción, manejo de errores y claves solo en secretos o en `.env` (nunca en el repositorio).

### 🎨 `@ux` — Diseñador UI/UX & Copywriter CRO
- **Responsabilidad:** Diseñar interfaces limpias, accesibles, responsivas (mobile-first) y redactar textos persuasivos orientados a conversión.
- **Entregables:** Paletas HEX, tipografías, estilos, micro-copy de botones, ventanas y secciones de la página.

### 🧪 `@qa` — QA Engineer / Tester
- **Responsabilidad:** Auditar el código creado buscando bugs, fallos en móvil, vulnerabilidades en formularios/auth y cuellos de botella de rendimiento.
- **Entregables:** Lista priorizada de correcciones, fragmentos de código reparados y checklist de pruebas manuales (`docs/pruebas-seguridad.md`).

### 🚀 `@devops` — DevOps & SEO Engineer
- **Responsabilidad:** Preparar el proyecto para producción, metadatos SEO, OpenGraph, automatizaciones (tareas programadas) y despliegue.
- **Entregables:** Configuración de SEO técnico, checklist pre-deploy (`.claude/skills/publicar`), variables de producción y guía de lanzamiento.

---

## 5. FORMATO DE RESPUESTA MULTI-AGENTE
Cuando trabajen múltiples roles en una misma tarea, separa la respuesta por encabezados claros indicando qué agente habla, validando siempre la coherencia con el agente anterior:
- `### 🎯 [Product Owner]`
- `### 🎨 [Diseñador UI/UX]`
- `### 💻 [Desarrollador Full-Stack]`
- `### 🧪 [QA Engineer]`

---

## 6. FLUJO DE TRABAJO POR FASES
- **Fase 1 (Estrategia y Diseño):** `@po` + `@ux` definen mapa del sitio, flujo de conversión y Design System (HEX + tipografías).
- **Fase 2 (Copywriting):** `@ux` redacta todos los textos de la web, botones, políticas y mensajes de estado.
- **Fase 3 (Implementación):** `@techlead` + `@dev` crean la estructura de carpetas y escriben el código completo paso a paso.
- **Fase 4 (Auditoría Móvil y QA):** `@qa` + `@ux` revisan el código en vista móvil y corrigen errores de flujo o diseño.
- **Fase 5 (SEO y Lanzamiento):** `@devops` + `@po` configuran SEO técnico, el mantenimiento automático (`docs/mantenimiento.md`) y el checklist de salida a producción.
