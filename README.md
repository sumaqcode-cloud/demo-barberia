# Barbería El Corte — Plantilla demo

Landing page para negocio local, hecha con **HTML, CSS y JavaScript puro** (sin frameworks ni dependencias).

**Estilo:** Vintage oscuro con latón y la franja del poste de barbero.

## Qué incluye
- Carta de servicios con pestañas y precios estilo pizarra clásica (cada servicio tiene botón **Reservar** a WhatsApp).
- Sección "El ritual de la toalla caliente" en 4 pasos.
- Galería de estilos con ilustraciones propias (`assets/images/gallery/*.svg`).
- Barberos con monogramas, opiniones y formulario de reserva (servicio, día, hora y barbero) que arma el mensaje de WhatsApp.
- Indicador **Abierto / Cerrado** automático según la hora de Lima.
- Botón flotante y enlaces a **WhatsApp** con mensajes ya escritos.
- Menú móvil, diseño adaptable a celular, tablet y escritorio, y animaciones suaves (se desactivan si el usuario prefiere menos movimiento).
- Mapa de Google, horarios y redes sociales.

## Cómo personalizar
Todo se edita en **`config/site-config.js`**, sin tocar el HTML:

- Nombre, teléfono, WhatsApp (`whatsapp: '51XXXXXXXXX'`), correo, dirección y horarios.
- `openingHours`: horario real para el indicador *Abierto / Cerrado* (0 = domingo).
- `social`: deja el valor vacío (`''`) para ocultar una red.
- `services`: nombre, categoría, precio, duración, descripción y etiqueta opcional.
- `barbers`, `styles`, `testimonials`, `timeSlots`, `schedule` y `openingHours`.
- `messages`: textos que se envían por WhatsApp.

Los colores y la tipografía están al inicio de `css/style.css` (variables `:root`).

## Estructura
```
index.html
config/site-config.js   ← datos del negocio
css/style.css           ← estilos
css/responsive.css      ← celular y tablet
js/main.js              ← menú, WhatsApp, horario, formularios (común)
js/catalog.js           ← secciones propias de este rubro
js/contact.js           ← ayudas del formulario
assets/                 ← logo e ilustraciones
```

## Publicar
Sube la carpeta tal cual (con `index.html` en la raíz) a GitHub y conéctala a Cloudflare Pages: sin comando de build y con el directorio de salida `/`.

---
Negocio ficticio de demostración · Plantilla de [SumaqCodeStudio](https://sumaqcodestudio.com/)
