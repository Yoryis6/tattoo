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
6. Muéstrame la lista de archivos cambiados **antes** del commit.

---

## 2. CONTEXTO DEL PROYECTO ACTUAL
- **Nombre del Proyecto:** «tattoo» (carpeta `H:\PROYECTOS\tattoo` y repositorio; antes «tatoo», corregido el 2026-12-14).
- **Estudio y artista:** el estudio se llama **«Ink by Mery»** y el logo lleva **«Tattoo»** debajo (provisional mientras la artista confirma el nombre definitivo). La artista es **Merylaura Galán** (Instagram `@_inkbymery_`, https://www.instagram.com/_inkbymery_/). Estilos según su Instagram: Fine line, Blackwork y diseños personalizados.
- **Datos de contacto públicos:** WhatsApp **+57 320 564 6081** (ya es público en su Instagram); barrio **San José**, Barranquilla (nunca la dirección); horario **lunes a viernes de 9:00 a. m. a 6:00 p. m. y sábados de 10:00 a. m. a 4:00 p. m.**
- **Propósito:** sitio web del estudio de tatuajes de una amiga del usuario, que trabaja **en su casa en Barranquilla (Colombia)**. Muestra sus trabajos, explica los servicios y precios, publica un blog y recibe pedidos de cita y cotización.
- **Público:** todo tipo de público **mayor de 18 años** de Barranquilla y alrededores que quiera tatuarse, maquillarse de forma permanente, cubrir o borrar un tatuaje.
- **Dominio:** por definir con el usuario.
- **Repositorio:** https://github.com/Yoryis6/tattoo (privado; rama `main` = producción; creado por el usuario el 2026-12-14)
- **Stack:** HTML/CSS estático + JavaScript propio, Cloudflare Pages, Supabase y Brevo (el de la plantilla; aprobado por el usuario el 2026-12-11).
  - Páginas HTML/CSS estáticas + JavaScript propio en `public/js/`, estilos en `public/css/`, fuentes en `public/fonts/`; publicación en Cloudflare Pages (cada envío a `main` se publica solo; comando `bash scripts/build-site.sh`, salida `dist`); base de datos, cuentas y fotos en Supabase; correos con Brevo.
  - **Diseño visual:** igual a la plantilla **DarkInk** (TemplateMonster #70625, HTML5 de pago; demo en https://livedemo00.template-help.com/wt_prod-16368/): misma estructura, proporciones, colores, tipografías y efectos, reconstruidos con **código propio** y sin librerías externas. No se copian su código, imágenes, íconos ni textos. Ficha completa con medidas y efectos: `docs/referencia-diseno.md`.
  - **Mantenimiento automático** (`.github/workflows/mantenimiento.yml`, guía en `docs/mantenimiento.md`): en cada envío a `main` revisa el HTML compilado, enlaces, pruebas de Python, seguridad del código (Semgrep), claves filtradas (Gitleaks) y librerías (Retire.js); cada lunes y a mano, además, el sitio en vivo (Lighthouse con mínimos en `lighthouserc.json`, cabeceras, TLS, OWASP ZAP), `supabase/tests/permisos.sql` contra la base real y un respaldo cifrado. El ataque activo de ZAP solo corre a mano. Necesita en GitHub las variables `SITIO_URL`, `DOMINIO_RAIZ` y `PAGINAS_PRIVADAS`, y los secretos `SUPABASE_DB_URL` (cadena «Session pooler») y `RESPALDO_CLAVE`.
- **Páginas públicas** (nombres en español, sin mayúsculas en archivo):
  - `index.html` — Inicio
  - `sobre-mi.html` — Sobre la artista
  - `servicios.html` — Servicios
  - `galeria.html` — Galería (mosaico con filtros y visor)
  - `blog.html` — Blog (lista de entradas)
  - `entrada.html` — Entrada del blog
  - `cita.html` — Pide tu cita (formulario cotización + WhatsApp)
  - `precios.html` — Precios
  - `preguntas.html` — Preguntas frecuentes y cuidados
  - `contacto.html` — Contacto
  - `privacidad.html` — Política de privacidad (Ley 1581/2012)
  - `consentimiento.html` — Consentimiento informado (texto modelo, pendiente de revisión)
  - `404.html` — Página no encontrada
- **Páginas privadas** (`/panel/`, acceso solo por **enlace mágico** al email de la artista, **registro público desactivado** en Supabase Auth, `shouldCreateUser: false`):
  - `/panel/login.html` — solicita email, envía magic link (Supabase Auth)
  - `/panel/dashboard.html` — resumen: citas pendientes, últimas fotos galería, últimos posts blog
  - `/panel/citas.html` — lista citas, filtrar, ver detalle, cambiar estado (pendiente/confirmada/cancelada), responder por WhatsApp/email
  - `/panel/galeria.html` — subir fotos (JPG/PNG/WebP, máx. 5 MB, validado en cliente y en Supabase Storage), editar título/categoría/orden, eliminar
  - `/panel/blog.html` — crear/editar/eliminar entradas, subir imagen destacada (mismas reglas), previsualizar
  - `/panel/personalizar.html` — **Personalizar sitio** (pestañas): Textos, Colores (HEX válido + check contraste en BD + vista previa), Fondos (imágenes portada/secciones, JPG/PNG/WebP máx. 5 MB), General (nombre, logo, WhatsApp, barrio, horario, redes, SEO)
  - `/panel/medios.html` — biblioteca de medios (ver, borrar, copiar URL temporal firmada de Supabase Storage)
- **Servicios** (decisión del usuario, 2026-12-11): tatuaje, maquillaje permanente, cubrir tatuajes (cover up), diseño a medida y borrado de tatuajes. **No** se ofrece piercing.
- **Reglas de Negocio Críticas:**
  1. **Solo mayores de 18 años** (decisión del usuario, 2026-12-11). El formulario de cita pide fecha de nacimiento y una casilla «Confirmo que soy mayor de 18 años»; el servidor rechaza a menores.
  2. **El estudio está en la casa de la artista: la dirección exacta nunca se publica** (ni en páginas, ni en el código, ni en mapas). Solo se nombra el barrio o la zona; la dirección se entrega por WhatsApp al confirmar la cita. No hay mapa de Google.
  3. El formulario de cita exige **dos casillas obligatorias**: (a) «Confirmo que soy mayor de 18 años» y (b) «Autorizo el tratamiento de mis datos según la Ley 1581 de 2012 y la Política de Privacidad»; el servidor rechaza si falta alguna.
  4. Las fotos de referencia que suben los clientes son **privadas** (solo las ve la artista en el panel, con enlaces temporales firmados, bucket privado en Supabase Storage).
  5. Consentimiento informado antes de tatuar: texto modelo en `consentimiento.html`, hecho con la Ley 1581 de 2012 (datos sensibles de salud) y la Resolución 2263 de 2004 (establecimientos de estética y similares); lo revisan la artista y un abogado antes de usarlo.
  6. Precios en pesos colombianos y **bajo cotización** (no se publican valores; decisión del usuario, 2026-12-14).
  7. **Seguridad del panel:** registro público desactivado en Supabase Auth; magic link con `shouldCreateUser: false`; RLS de escritura verifica que `auth.uid()` está en tabla `admins` (no basta `authenticated`).
  8. **Contraste AA (WCAG 2.1):** textos y botones cumplen 4.5:1. El rojo `#f13f3f` se mantiene como acento decorativo; botones usan rojo ajustado; etiquetas gris ajustado.
  9. **CSP en `_headers`:** `img-src` y `connect-src` incluyen dominio del proyecto Supabase (placeholder `TU-PROYECTO.supabase.co` hasta crear el proyecto).
  - Acción principal (CTA) del visitante: **«Pide tu cita»**: formulario de cotización (idea, zona del cuerpo, tamaño aproximado, fecha preferida, foto de referencia opcional) y, como segunda opción, el número de **WhatsApp** en la franja de datos, en «Pide tu cita» y en «Contacto» (sin botón flotante: decisión del usuario, 2026-12-14).
  - Formulario de contacto (inicio y `contacto.html`): se mantiene junto al WhatsApp. En la Fase 3 guarda el mensaje en la tabla `mensajes` de Supabase y le avisa por correo a la artista con Brevo (igual que la inscripción del proyecto tyguas).
- **Estilo Visual:**
  - Paleta (base DarkInk aprobada 2026-12-11; ajustes de contraste 2026-12-13; si la artista pide otra, se cambia con permiso del usuario):
    - Fondos: `#1b1b1b` (base), `#202020` / `#1d1d1d` / `#151515` (bloques)
    - Textos: `#ffffff` (títulos), `#9b9b9b` (cuerpo), `#a1a1a1` (muted), **`#8a8a8a`** (subtle — ajustado para 4.5:1 sobre `#1b1b1b`)
    - **Acento decorativo:** `#f13f3f` (rojo DarkInk original, solo elementos no textuales: barras, líneas, iconos decorativos)
    - **Rojo de botones (fondo con texto blanco, AA):** `#dc3131` (4,64:1); al pasar el cursor `#c82d2d` (5,43:1).
    - **Rojo de texto sobre fondo oscuro (AA):** `#f25050` (4,95:1 sobre `#1b1b1b`, 4,69:1 sobre `#202020`) — enlaces activos, «Ver detalles», etiquetas y contorno de foco.
    - Líneas guía: `rgba(255,255,255,0.06)`
    - Bordes campos: `rgba(255,255,255,0.3)`
  - Tipografías: **Montserrat** (400, 500, 600, 700; títulos MAYÚSCULAS peso 700, menú y botones) y **Lato** (300 cursiva, 400, 400 cursiva, 700; texto). Licencia OFL, alojadas en `public/fonts/`.
  - Sitios de referencia: plantilla DarkInk (ver Stack y `docs/referencia-diseno.md`).
  - Fotos: mientras la artista no envíe las suyas, fotos libres (Unsplash/Pexels) **marcadas como provisionales**. Testimonios y equipo ocultos hasta tener datos reales.
  - **Puntos de quiebre (breakpoints) documentados como valores fijos** (no variables CSS en @media): 576, 768, 992, 1200, 1400, 1800 px.
- **Nivel de Guía:** paso a paso, sin asumir conocimientos previos, en este y en todo proyecto nuevo (decisión del usuario, 2026-12-11; ver sección 3).

---

## 2.1 REGLAS FIJAS (aprendidas en Infinity Systems y en la Iglesia Roca de Salvación; valen para todo proyecto)
- **Idioma:** todas las respuestas del asistente van en español (los comandos y palabras clave de programación se dejan tal cual). Los textos del sitio van en español, pero los nombres y términos que usa el cliente (su marca, estilos como «Fine line» o «Blackwork») se escriben tal cual los tiene él, sin traducirlos (regla del usuario, 2026-12-14).
- **Decisiones del usuario:** cada decisión del usuario se anota en este archivo con su fecha (sección 2.2).
- **Flujo de trabajo:** el asistente también sube cambios al repositorio, así que siempre se ejecuta `git pull` antes de modificar algo en el PC. Cada commit dice en español qué cambió y por qué.
- **Archivo de cuentas:** el usuario guarda sus cuentas y contraseñas en `CUENTAS*.md` (está en `.gitignore`). Claude **nunca** lo abre, lo lee, lo copia ni lo cambia; la protección de `.claude/` lo bloquea. Tampoco se piden ni se escriben contraseñas en el chat.
- **Archivos que no se editan a mano:** los exportados por herramientas (Wix u otras), los que genera un script y `dist/`. Se cambia el origen (el script o el archivo de ajustes) y se vuelve a generar. `.claude/hooks/proteger.py` lo hace cumplir.
- **Ajustes de diseño:** en un CSS propio, cada regla con un comentario que diga qué corrige y por qué. Los nombres de archivo van en minúsculas (Cloudflare usa Linux y distingue mayúsculas).
- **Seguridad — claves:** en el navegador solo la clave pública de Supabase («anon» o «publishable»). La `service_role` y las nuevas claves secretas (`sb_secret_...`), las claves de Brevo, SMTP u otros servicios van solo en los secretos de Supabase o GitHub, nunca en el código, en GitHub ni en el chat. `.env` nunca se sube.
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
- **Pendientes:** confirmación del nombre y logo del estudio; dominio; proyecto de Supabase; correo de la artista (para los avisos del formulario de contacto y la política de privacidad) y su documento de identidad para la política; fotos reales de los trabajos y de la artista; textos de maquillaje permanente, borrado (técnica) y cuidados; texto «Sobre mí» confirmado por la artista; revisión del consentimiento por un abogado; correo para `.well-known/security.txt`.

---

## 2.2 REGLAS PARA NO ROMPER LO QUE YA FUNCIONA (aprendido en la iglesia)
- Antes de cambiar algo, revisar qué más lo usa (`git grep`) y qué de la **lista de regresión** podría afectar.
- **Lista de regresión** (llenar a medida que el proyecto crece; todo esto debe seguir funcionando después de cada cambio): el menú lateral abre y cierra en celular y computador; **el menú lateral muestra todo su contenido en celular**; «Pide tu cita» no envía sin la casilla de mayor de edad y la de datos, y con ellas envía y confirma; el formulario de contacto envía y confirma; los enlaces de WhatsApp (franja de datos, «Pide tu cita» y «Contacto») abren el chat con el número de la artista; la galería filtra y abre el visor; el blog lista y abre entradas; el ingreso al panel y su lista de citas; **la dirección exacta no aparece en ninguna página pública**; todo respeta «reducir movimiento».
- **Decisiones del usuario:** se anotan aquí con fecha y no se revierten sin su permiso.
  - 2026-12-11: proyecto «tatoo» (nombre provisional) para el estudio en casa de una amiga del usuario en Barranquilla; se mantiene el stack de la plantilla.
  - 2026-12-11: el diseño será igual a la plantilla DarkInk (TemplateMonster #70625), reconstruido con código propio; ficha en `docs/referencia-diseno.md`. El archivo `codigo plantilla.md` es solo el marco de la página de TemplateMonster (no trae el diseño) y no se sube al repositorio.
  - 2026-12-11: solo mayores de 18 años; servicios: tatuaje, maquillaje permanente, cubrir tatuajes, diseño a medida y borrado (sin piercing); se incluye blog; paleta negra y roja de DarkInk.
  - 2026-12-13: formulario de cita con **doble casilla obligatoria**: mayoría de edad (18+) y autorización tratamiento de datos (Ley 1581/2012).
  - 2026-12-13: panel de administración **solo por enlace mágico** (magic link) al email de la artista; **registro público desactivado** en Supabase Auth; `shouldCreateUser: false`.
  - 2026-12-13: **RLS de escritura en panel** verifica que `auth.uid()` está en tabla `admins` (no basta role `authenticated`); su prueba se escribe en `supabase/tests/permisos.sql` cuando se cree la tabla en la Fase 3 (corrección 2026-12-13: aún no existe).
  - 2026-12-13: páginas públicas renombradas en español: `index.html`, `sobre-mi.html`, `servicios.html`, `galeria.html`, `blog.html`, `entrada.html`, `cita.html`, `precios.html`, `preguntas.html`, `contacto.html`, `privacidad.html`, `404.html`.
  - 2026-12-13: página única **«Personalizar sitio» (`/panel/personalizar.html`)** con pestañas: Textos, Colores (HEX válido + check contraste en BD + vista previa), Fondos (JPG/PNG/WebP máx. 5 MB), General.
  - 2026-12-13: validación de imágenes en **cliente y en Supabase Storage** (tipo MIME + tamaño máx. 5 MB); bucket fotos referencia clientes = **privado**.
  - 2026-12-13: **Contraste AA (WCAG 2.1 4.5:1):** rojo botones ajustado a `#dc3131` (corrección 2026-12-13: `#e03434` daba 4,46:1 y no cumplía), rojo de texto `#f25050`, gris subtle ajustado a `#8a8a8a`; `#f13f3f` permanece como acento decorativo (barras, iconos, líneas).
  - 2026-12-13: **CSP en `_headers`** actualizada: `img-src` y `connect-src` incluyen dominio Supabase (`TU-PROYECTO.supabase.co`).
  - 2026-12-13: **Breakpoints** documentados como valores fijos (576, 768, 992, 1200, 1400, 1800); no variables CSS `--bp-*` dentro de `@media`.
  - 2026-12-13: panel colores: validación HEX en cliente + check contraste en BD (función SQL) + aviso si ratio < 4.5:1.
  - 2026-12-13: **encabezados de rol obligatorios en todas las respuestas** (sección 5 actualizada): cada respuesta empieza con el rol correspondiente (Dueño del producto, Líder técnico, Desarrollador, Diseñador y redactor, Probador de calidad, Publicación y buscadores); al final de cada archivo el Probador de calidad revisa 3–5 líneas contra `docs/referencia-diseno.md`, sin datos inventados, sin dirección, sin inglés visible, funcional en celular.
  - 2026-12-13: claves de Supabase: en el navegador se usará la nueva clave **publishable** (`sb_publishable_...`, reemplaza a `anon`); la `service_role` y las nuevas claves secretas (`sb_secret_...`) van solo en los secretos (confirmado con la documentación actual de Supabase).
  - 2026-12-14: el proyecto se llama **«tattoo»** (antes «tatoo»): textos, código (`window.tattooFormularios`) y, cuando se cree, el repositorio de GitHub. La carpeta la renombra el usuario con VS Code cerrado.
  - 2026-12-14: repositorio de GitHub **`Yoryis6/tattoo`**, privado, creado por el usuario; se suben `main` y `fase-1-correcciones` sin unirlas.
  - 2026-12-14: **sitio de pruebas temporal en Vercel** (dirección `*.vercel.app`) mientras se define el dominio, porque el proveedor de internet del usuario bloqueó la dirección de pruebas de tyguas. `vercel.json` copia las cabeceras de `_headers` (todo cambio se hace en los dos) y agrega `noindex` a todo el sitio. Cuando haya dominio se publica en Cloudflare Pages y se borra `vercel.json`.
  - 2026-12-14: **el repositorio sigue privado y sin GitHub Pro**, así que GitHub no deja proteger `main`. En su lugar, **protección local**: `.githooks/pre-push` cancela todo `git push` a `main` (se activa una vez por PC con `git config core.hooksPath .githooks`). Todo cambio va en una rama aparte y entra a `main` con un pull request. No evita las ediciones hechas desde la página de GitHub: se recomienda no editar ahí.
  - 2026-12-14: **se quita el botón flotante de WhatsApp** de todas las páginas: hacía que la gente escribiera de una sin pasar por «Pide tu cita» ni por el formulario de contacto. El número sigue en la franja de datos, en «Pide tu cita» y en «Contacto».
  - 2026-12-14: **datos de la artista** (tomados de su Instagram y confirmados por el usuario): estudio «Ink by Mery» con «Tattoo» debajo, artista Merylaura Galán, WhatsApp, barrio San José, horario, precios bajo cotización, texto «Sobre mí» de ejemplo hasta que ella lo confirme, consentimiento informado modelo según la ley colombiana; dominio y correo de `security.txt` siguen pendientes.
  - 2026-12-14: se mantiene el **formulario de contacto** además del WhatsApp; el mensaje le llegará por correo a la artista (Fase 3, Supabase + Brevo).
  - 2026-12-14: **términos del cliente tal cual**: si el cliente usa palabras en inglés (marca, estilos), en el sitio se escriben como él las tiene; la regla de «todo en español» es para las respuestas del asistente.
  - 2026-12-14: **solo Claude Code**: el usuario no trabaja con Codex. Se quitaron `AGENTS.md`, `scripts/sincronizar-agentes.sh` y `.ps1`, las carpetas `.agents/` y `.codex/` y sus menciones; `.agents/` y `.codex/` quedan en `.gitignore` para que no vuelvan a aparecer.
  - 2026-12-13: **herramientas del kit** (sección 7): context7 antes de escribir código con librerías externas, serena para buscar funciones y referencias, playwright para probar las páginas y revisar la consola, y la habilidad `revision-codigo` antes de cada commit, con `/code-review` como segunda revisión opcional; si una herramienta no está disponible, se usa Grep, Read o búsqueda web y se avisa en la respuesta.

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

## 5. FORMATO DE RESPUESTA MULTI-AGENTE (OBLIGATORIO EN TODAS LAS RESPUESTAS)
Toda respuesta debe empezar con el encabezado del rol que trabaja, aunque sea un solo archivo. Si intervienen varios, cada parte lleva el suyo:
- `### 🎯 [Dueño del producto]` — requisitos, reglas de negocio, criterios de aceptación
- `### 🏗️ [Líder técnico]` — estructura de carpetas, base de datos, plan de pasos
- `### 💻 [Desarrollador]` — código
- `### 🎨 [Diseñador y redactor]` — diseño visual, textos y botones
- `### 🧪 [Probador de calidad]` — revisión de errores, celular, seguridad
- `### 🚀 [Publicación y buscadores]` — publicación, SEO, mantenimiento

Al terminar cada archivo, el **🧪 [Probador de calidad]** revisa en 3 a 5 líneas: que cumpla `docs/referencia-diseno.md`, que no haya datos inventados ni la dirección, que no haya inglés visible (salvo los términos que usa el cliente) y que funcione en celular.

---

## 6. FLUJO DE TRABAJO POR FASES
- **Fase 1 (Estrategia y Diseño):** `@po` + `@ux` definen mapa del sitio, flujo de conversión y Design System (HEX + tipografías).
- **Fase 2 (Copywriting):** `@ux` redacta todos los textos de la web, botones, políticas y mensajes de estado.
- **Fase 3 (Implementación):** `@techlead` + `@dev` crean la estructura de carpetas y escriben el código completo paso a paso.
- **Fase 4 (Auditoría Móvil y QA):** `@qa` + `@ux` revisan el código en vista móvil y corrigen errores de flujo o diseño.
- **Fase 5 (SEO y Lanzamiento):** `@devops` + `@po` configuran SEO técnico, el mantenimiento automático (`docs/mantenimiento.md`) y el checklist de salida a producción.

---

## 7. HERRAMIENTAS DEL KIT
- **context7:** consultarlo antes de escribir código que use cualquier librería externa, para trabajar con su documentación actual.
- **serena:** usarlo para buscar funciones y referencias en vez de leer archivos completos.
- **playwright:** usarlo para probar las páginas en el navegador y revisar la consola.
- **Revisión antes de cada commit:** se usa la habilidad `revision-codigo` del proyecto; `/code-review` es una segunda revisión opcional.
- Si una herramienta no está disponible, usa Grep, Read o búsqueda web y avísalo en la respuesta.

---

## MANTENIMIENTO SEGÚN LA GUÍA DEL 2026-12-20 — ESTADO: ACTIVO
Pedido del usuario (2026-12-20): todos los proyectos con las mismas reglas de seguridad y mantenimiento que TYGUAS (la versión de referencia está en `H:\PROYECTOS\plantilla`).
- Dos flujos: `.github/workflows/mantenimiento.yml` y `.github/workflows/mantenimiento-complementario.yml` (accesibilidad con `scripts/accesibilidad.cjs` —axe-core, WCAG 2.2 AA, celular y computador—, buscadores, pruebas de JavaScript, dominio y vigilancia diaria). Guía: `docs/mantenimiento-complementario.md`.
- Activado antes de publicar el sitio: lo que necesita la dirección (Lighthouse, cabeceras, TLS, ZAP, dominio y vigilancia) se salta solo hasta que exista la variable `SITIO_URL`. Al publicar: crear en GitHub `SITIO_URL`, `SITIO_PROVISIONAL` y, con Supabase, `SUPABASE_URL`, `SUPABASE_PUBLICA` y los secretos `SUPABASE_DB_URL` y `RESPALDO_CLAVE` (los pone el usuario); en el dominio SPF, DMARC, CAA y DNSSEC (sección 2.1 de la plantilla).
- **Meta:** Lighthouse 100 en las cuatro categorías, cero errores de accesibilidad (WCAG 2.2 AA), cero vulnerabilidades altas, cabeceras y TLS en A o A+. Los mínimos de `lighthouserc.json` son un piso: nunca se bajan sin permiso del usuario.
- Si un flujo sale en rojo, corregirlo es prioridad. Nunca se «arregla» una revisión quitándola, bajando un mínimo o agregando una excepción sin revisarla y anotarla en `docs/mantenimiento.md` («Falsos positivos»).
- Primera revisión (2026-12-20): 0 violaciones de accesibilidad en 13 páginas tras subrayar los enlaces del pie (`link-in-text-block`) y quitar el `aria-label` del logo (`label-content-name-mismatch`; ahora su nombre es el texto visible «Ink by Mery Tattoo»). COOP pasó a `same-origin`.
