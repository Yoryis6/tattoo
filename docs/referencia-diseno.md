# Referencia de diseño: plantilla «DarkInk» (TemplateMonster #70625)

Ficha técnica de la plantilla que el usuario eligió como modelo, levantada el 2026-12-11 recorriendo la demo en vivo (`livedemo00.template-help.com/wt_prod-16368`) con el navegador: medidas y colores tomados de sus estilos calculados.

**Cómo se usa esta ficha:** el sitio de «tattoo» reproduce la **misma estructura, proporciones, colores, tipografías y efectos**, escritos con **código propio** (como se hizo en tyguas con la plantilla Bmxmou). **No se copian** su código, sus imágenes, sus íconos ni sus textos: la plantilla es de pago y esos archivos son de su autor. El nombre y el logo «DarkInk» se reemplazan por la identidad del estudio.

---

## 1. Tecnología original y su equivalente en «tattoo»

| En la plantilla | En «tattoo» (por qué) |
|---|---|
| HTML5 estático + Bootstrap 4 (rejilla) | HTML estático + CSS propio con rejilla `grid`/`flex` (sin dependencias). |
| jQuery + `core.min.js` con complementos | JavaScript propio en `public/js/` (la CSP solo permite scripts propios). |
| RD Navbar (menú lateral) | Menú lateral propio (`menu.js`). |
| Swiper (portada) y Owl Carousel (equipo, testimonios, galería, logos) | Carrusel propio con `scroll-snap` + botones. |
| LightGallery (visor de fotos) | Visor propio con `<dialog>`. |
| Isotope (mosaico de galería con filtros) | Rejilla CSS + filtros con JavaScript propio. |
| WOW + animate.css (apariciones al bajar) | `IntersectionObserver` + clases CSS propias. |
| Material Parallax (fondos que se mueven) | Paralaje propio con `transform` (desactivado con «reducir movimiento»). |
| Google Maps | **No se usa:** el estudio está en una casa; solo se muestra el barrio (ver sección 9). |
| Google Fonts por enlace externo | Montserrat y Lato **alojadas en el sitio** (`public/fonts/`, licencia OFL). |
| Formularios por PHP (RD Mailform) | Supabase (tabla con RLS) + aviso por Brevo. |

---

## 2. Sistema de diseño

### 2.1 Colores (tomados de la demo)

| Uso | Valor |
|---|---|
| Fondo general | Textura oscura en imagen (`body-bg.jpg`), tono base ≈ `#1d1d1d`. Se reproduce con `#1b1b1b` + ruido sutil en SVG propio. |
| Fondo de bloques (encabezado fijo, menú, tarjetas) | `#202020` / `#1d1d1d` / `#151515` |
| Texto normal | `#9b9b9b` |
| Texto secundario / campos | `#a1a1a1`, `#787878` |
| Títulos y texto destacado | `#ffffff` |
| **Acento (rojo)** | `#f13f3f` (variante cálida `#f5543f` en pocos detalles) |
| Líneas guía verticales y separadores | `rgba(255,255,255,0.06)` |
| Bordes de campos | `rgba(255,255,255,0.3)` aprox. |
| Franja del mapa (se elimina) | gris claro `#e5e4e0` |

### 2.2 Tipografías

- **Montserrat** (400, 500, 600, 700): títulos, menú, botones, nombres. Títulos **en MAYÚSCULAS, peso 700**.
- **Lato** (300 cursiva, 400, 400 cursiva, 700): texto corrido, 16 px, interlineado 1.5.

| Elemento | Celular (base) | ≥ 1200 px |
|---|---|---|
| `h1` | 30 px, interlineado 1.5, espaciado 0.02em | **60 px**, interlineado 1.2 |
| `h2` | 28 px, interlineado 1.5 | **48 px**, interlineado 1.25 |
| `h3` | 24 px | 32 px |
| `h4` | 22 px (Lato 700) | 24 px (Montserrat 500 en tarjetas) |
| Párrafo | 16 px / 1.5, `#9b9b9b` | igual |
| Destacado (`.big`, `.lead`) | 18 px, blanco o gris | igual |
| Palabra gigante de la portada | se reduce | **150 px**, Montserrat 700, rojo |
| Enlaces del menú | 18 px Montserrat 400, espaciado 0.9 px | igual |
| Botón | 14 px Montserrat 500, MAYÚSCULAS, espaciado 0.84 px | igual |

### 2.3 Medidas y ritmo

- Contenedor: **1200 px** de ancho máximo (rejilla de 12 columnas, márgenes de 15 px).
- Puntos de quiebre: **576, 768, 992, 1200** (y 1400 / 1800 para el encabezado ancho).
- Separación vertical de secciones:
  - Normal (`section-lg`): 60 px en celular → 85 px (≥768) → 100 px (≥992) → **115 px** (≥1200).
  - Grande (`section-xl`): 120 px (≥992) → 140 px (≥1200).
  - Media (`section-md`): 70 px (≥768) → 80/90 px (≥992).
- **Esquinas rectas en todo** (sin redondeo), excepto las fotos de testimonios (círculo).

### 2.4 Detalles de identidad que se repiten en todas las páginas

1. **Líneas guía verticales:** dos líneas finas (`1px`, blanco al 6 %) que recorren la página de arriba abajo: una en el borde izquierdo del contenedor y otra en el centro. Dan el aspecto de «plano de diseño».
2. **Barra roja junto al título:** cada `h2` de sección lleva a su izquierda una barrita vertical roja de **1 px × 35 px**, colocada a −31 px del texto y a 12 px de su borde superior.
3. **Rayita roja horizontal:** un trazo rojo de **35 px × 1 px** que «flota» sobre las líneas guía, en distintas posiciones (26 %, 48 % o 63 % del ancho) para unir secciones.
4. **Textura de fondo** granulada oscura en todo el sitio.

---

## 3. Componentes

### 3.1 Logo
Palabra en Montserrat 700 MAYÚSCULAS: primera mitad **blanca**, segunda mitad **roja**, cruzadas por una franja diagonal que «corta» las letras. Tamaño en encabezado ≈ 181 × 26 px. **En «tattoo» se diseña un logo propio** con la misma lógica de dos tonos (cuando exista el nombre definitivo).

### 3.2 Pantalla de carga
- Fondo de la textura oscura a pantalla completa.
- Logo centrado y debajo una **barra de progreso** (≈ 160 × 6 px) que se llena de rojo sobre blanco.
- Desaparece con fundido cuando la página terminó de cargar.
- En «tattoo»: máximo ~0,8 s, se omite con «reducir movimiento» y nunca tapa el contenido si falla el JavaScript (cuida Lighthouse).

### 3.3 Encabezado y menú
- **Encabezado fijo** de 70 px de alto, fondo transparente sobre la portada y `#202020` (sombra suave) al bajar. Contiene **solo el logo (izquierda) y el botón de tres rayas rojas (derecha)**. Las rayas son de distinto largo (efecto escalonado).
- En las páginas internas, encima del encabezado hay una **franja de datos**: «Llámanos: …» y «Horario: …», con la etiqueta en rojo y el dato en blanco, 13 px.
- **Menú lateral:** panel de **330 px** que entra desde la derecha (0,5 s, curva `cubic-bezier(0.4,0,0.2,1)`, 0,1 s de retraso), fondo `#202020`, 125 px de margen superior. La «X» de cerrar es roja.
  - Cada opción: Montserrat 18 px blanca, relleno 19 px 30 px 19 px 40 px, **separador de 1 px** entre opciones.
  - Opción activa y al pasar el cursor: **roja** (transición 0,3 s).
  - Opciones con submenú: flecha roja a la derecha que despliega la lista.

### 3.4 Botones
- **Botón principal:** texto blanco sobre un **bloque rojo que cubre solo el 64 % del ancho**; el resto del texto queda sobre el fondo oscuro. **Al pasar el cursor el bloque rojo se estira al 100 %** (250 ms). Relleno 11 px 32 px; esquinas rectas.
- Tamaños: pequeño (6 px 25 px, 12 px), grande (16 px 50 px, 14 px).
- **Enlace con flecha:** «VER TODA LA GALERÍA →», Montserrat 14 px MAYÚSCULAS blanco con flecha roja.
- **Botón volver arriba:** cuadrado rojo de 50 × 50 px fijo abajo a la derecha (15 px del borde), con flecha blanca; aparece al bajar.

### 3.5 Formularios
- Campos transparentes con **borde fino claro**, alto mínimo 50 px, relleno 12 px 19 px, texto 14 px `#a1a1a1`.
- **Ícono rojo de línea** dentro del campo, a la izquierda (persona, sobre, teléfono, lápiz).
- Listas desplegables con flecha a la derecha; área de texto de ~110 px.
- Botón principal al final.

### 3.6 Tarjeta de persona (equipo)
- Ancho máximo 370 px, foto **en blanco y negro**, sombra `0 0 22px rgba(0,0,0,0.28)`.
- Pie de tarjeta `#1d1d1d` con nombre (Montserrat 500, blanco → rojo al pasar el cursor) y cargo (gris, 14 px), y una **línea roja inferior de 3 px**.
- **Al pasar el cursor**, el pie sube (0,7 s) y aparecen los íconos de redes sociales.

### 3.7 Servicio con ícono
Ícono rojo de **línea fina** (~50 px) a la izquierda del título (Montserrat 700, MAYÚSCULAS, blanco, ~20 px) y debajo un texto gris de 2–3 líneas. Se ordenan en 2 columnas (inicio) o 3 (página de servicios).

### 3.8 Testimonio
Comillas grandes **grises translúcidas** arriba, texto en blanco/gris claro, y abajo una foto circular de 74 px con nombre (Lato 700, blanco) y «Cliente» en gris. Dos por fila.

### 3.9 Elemento de galería
- Foto a sangre (sin márgenes), fondo negro.
- **Al pasar el cursor** (0,5 s): la foto se aclara al 70 % y **crece al 105 %**; aparece un **marco blanco de 2 px** a 20 px de los bordes, el título en blanco (24 px, 700) centrado, y en la esquina inferior derecha un **triángulo blanco cortado en diagonal con un «+» rojo**.
- Al hacer clic se abre el visor a pantalla completa con flechas.

### 3.10 Lista de precios
- **Lista clásica:** cada fila con el nombre del servicio (Montserrat, blanco) y debajo la duración («60 – 120 minutos», gris pequeño); el **precio en rojo grande a la derecha**; separador de 1 px blanco al 6 %.
- **Bloque «Visítanos / Precios»:** tres piezas encajadas: a la izquierda un **recuadro con borde rojo fino** con horarios (día en Montserrat blanco, hora en MAYÚSCULAS gris pequeño) y enlace «PIDE TU CITA →»; al centro una **foto vertical en blanco y negro** que sobresale por arriba y por abajo; a la derecha un **bloque rojo macizo** con los precios «DESDE $…».

### 3.11 Pie de página
- Fila con logo a la izquierda y el menú horizontal (Montserrat 16 px blanco, opción activa en rojo).
- Debajo, centrado: «© año · Todos los derechos reservados · Política de privacidad».

---

## 4. Efectos y animaciones

| Efecto | Detalle | En «tattoo» |
|---|---|---|
| Pantalla de carga | Logo + barra roja | Igual, breve |
| Portada | Carrusel con **fundido + acercamiento** de la imagen; los textos suben con «fadeInUp» escalonado (100, 250 y 450 ms) | Igual (con una o varias diapositivas) |
| Apariciones al bajar | Fundido (`fadeIn`) en las fotos grandes; también `fadeInUp/Left/Right` | Igual con `IntersectionObserver` |
| Encabezado | Se vuelve sólido al bajar; menú lateral que se desliza | Igual |
| Botones | Bloque rojo 64 % → 100 % | Igual |
| Galería | Acercamiento + marco + «+» | Igual |
| Tarjetas de equipo | Pie sube y muestra redes | Igual |
| Paralaje | Fondos de «video» y «suscripción» se mueven más lento que la página | Igual, solo en computador |
| Carruseles | Equipo, testimonios, galería (3 a la vista, flechas blancas a los lados), logos de clientes | Igual |
| Volver arriba | Botón rojo que aparece al bajar | Igual |
| **Reducir movimiento** | La plantilla no lo respeta | **Se respeta siempre** (regla del proyecto) |

---

## 5. Página por página

### 5.1 Inicio (`index.html`)
1. **Portada** (alto ≈ 770 px en computador): a la izquierda una **palabra gigante roja de 150 px** («DARK») con una **palabra blanca girada 90°** pegada a su derecha («INK», 60 px); debajo el título blanco de 60 px («TATTOO SALON»), un párrafo gris de 18 px y el botón principal. A la derecha, **retrato en blanco y negro** recortado que llega al borde inferior. Abajo, centrados: «Llámanos: …» y «Horario: …» (etiqueta roja, dato blanco).
2. **Sobre el estudio:** a la izquierda **dos fotos verticales en blanco y negro escalonadas** (la segunda más abajo) con la palabra «NUESTRA GALERÍA» **escrita en vertical** en gris; a la derecha el título en dos líneas, una frase destacada blanca de 18 px, un párrafo gris y una **firma manuscrita** alineada a la derecha.
3. **Qué hacemos:** a la izquierda 4 servicios con ícono en 2 × 2; a la derecha una **foto grande de torso tatuado en blanco y negro que se funde con el fondo** (aparece con fundido).
4. **Nuestro equipo:** título a la izquierda y botón «VER TODO EL EQUIPO» a la derecha; 3 tarjetas de persona.
5. **Testimonios:** 2 testimonios por fila.
6. **Galería:** título + enlace «VER TODA LA GALERÍA →»; **carrusel a todo el ancho de la pantalla** con 3 fotos visibles y flechas blancas.
7. **Escríbenos:** a la izquierda un retrato en blanco y negro (aparece con fundido); a la derecha título, texto y formulario (nombre, correo, teléfono, mensaje) con íconos.
8. Mapa a todo el ancho → **se elimina** en «tattoo».
9. Pie de página.

### 5.2 Nosotros (`about-us.html`)
- **Encabezado interno** (se repite en todas las páginas internas): franja de datos arriba; título grande de la página a la izquierda (60 px, blanco); **foto en blanco y negro a la derecha**; debajo, ruta de navegación «Inicio › Nosotros» (actual en rojo).
- **Quiénes somos:** foto grande a la izquierda, texto a la derecha y dos datos con ícono rojo: «Horario» (lunes a viernes, sábado, domingo) y «Ubicación».
- **Video de presentación:** franja con **fondo en paralaje** oscurecido, título centrado, texto y **botón circular de reproducir** (círculo blanco translúcido con triángulo).
- **Nuestro equipo:** carrusel de tarjetas de persona + botón «PIDE TU CITA».
- **Suscríbete:** franja con fondo en paralaje, título, texto y campo de correo con ícono unido al botón rojo.
- Mapa + pie.

### 5.3 Servicios (`services.html`)
- Encabezado interno.
- **Por qué elegirnos:** dos fotos escalonadas en blanco y negro + texto + botón «RESERVA AHORA».
- **Qué hacemos:** **6 servicios en 3 columnas** con ícono rojo de línea (en la demo: tatuaje, piercing, maquillaje permanente, cubrir tatuajes, diseño a medida, borrado láser).
- **Visítanos / Precios** (componente 3.10).
- Mapa + pie.

### 5.4 Galería (`gallery.html`)
- Encabezado interno.
- **Mosaico a todo el ancho** de 10 fotos en 5 columnas con alturas distintas (tipo «adoquines»), sin espacios entre fotos; efecto de 3.9 y visor al hacer clic.
- Botón «VER MÁS» centrado que carga más fotos.

### 5.5 Blog (`blog-classic.html`) y entrada (`blog-post.html`)
- Lista de entradas: foto, título, fecha/autor y resumen; columna lateral con buscador.
- Entrada: contenido, datos de la entrada, botones para compartir y recuadro «Sobre el autor».
- *(Pendiente decidir si «tattoo» tendrá blog.)*

### 5.6 Pide tu cita (`appointment.html`)
- Retrato grande a la izquierda que se funde con el fondo.
- A la derecha: título «PIDE TU CITA», texto y formulario en **2 columnas**: nombre | correo; teléfono | servicio (lista); fecha | artista (lista); comentario (ancho completo); botón.

### 5.7 Precios (`pricing.html`)
- Foto de torso a la izquierda + **lista clásica de precios** a la derecha.
- Carrusel de **logos** (premios / marcas) en gris.
- Bloque «Visítanos / Precios».

### 5.8 Contacto (`contacts.html`)
- Formulario de contacto + datos; mapa.

### 5.9 Páginas especiales
- **404:** logo arriba, «PÁGINA NO ENCONTRADA», **«404» rojo gigantesco**, texto y botón «VOLVER AL INICIO»; pie mínimo.
- **Próximamente (`coming-soon.html`)** con cuenta regresiva, **503** (mantenimiento) y **Resultados de búsqueda**.
- **Política de privacidad:** texto largo con títulos.

---

## 6. Celular (por debajo de 992 px)

Comportamiento de la plantilla, que «tattoo» conserva:
- Títulos bajan a 30 px (`h1`) y 28 px (`h2`); la palabra gigante de la portada se reduce proporcionalmente.
- Las rayitas rojas horizontales y parte de las decoraciones se ocultan (`block-line-primary-horizontal` solo desde 992 px).
- Columnas pasan a una sola; las fotos escalonadas se apilan.
- El menú lateral ocupa el alto completo.
- Separación de secciones menor (60 px).

---

## 7. Qué cambia en «tattoo» y por qué

| En la plantilla | En «tattoo» |
|---|---|
| Nombre y logo «DarkInk» | Nombre y logo propios del estudio (por definir). |
| Textos en inglés de ejemplo | Textos en español escritos para el estudio (Fase 2). |
| Fotos de banco de la plantilla | Fotos reales de la artista; mientras tanto, fotos libres (Unsplash/Pexels) **marcadas como provisionales**. |
| Íconos de la plantilla | Íconos de línea propios (SVG) con el mismo estilo. |
| Equipo de 3 tatuadores | Tarjeta de **la artista** (y más tarjetas si se suman personas). |
| Testimonios inventados | **Ocultos** hasta tener opiniones reales autorizadas. |
| Mapa de Google con dirección exacta | **Eliminado**: el estudio es en una casa; solo se nombra el barrio. |
| Formularios por PHP | Supabase + Brevo, con validación y confirmación. |
| Logos de clientes/premios | Solo si existen reales. |
| Suscripción a noticias | Opcional (Brevo), por definir. |
| 503, «Próximamente», búsqueda | No se necesitan en el primer lanzamiento. |
