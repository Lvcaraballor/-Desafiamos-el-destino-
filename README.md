# ¿Desafiamos el destino?

Un libro digital de cinco cartas sobre el amor, la distancia y las cosas que permanecen. Una experiencia narrativa breve, pensada para leerse como un recuerdo íntimo que alguien decidió guardar en papel.

---

## Concepto e inspiración

La experiencia toma como punto de partida emocional la idea de un vínculo que persiste pese al tiempo y la distancia. La referencia es conceptual: todos los textos de las cartas y la ilustración del proyecto son originales. No se incluyen letras de canciones.

El objetivo es que cada persona descubra una historia coherente de encuentros, ausencias, temor al cambio y esperanza, en una interfaz que evoca un libro personal de estética editorial, vintage y cinematográfica.

## Tecnologías

- HTML5 semántico
- CSS3, variables y animaciones adaptables
- JavaScript vanilla
- Google Fonts: Cormorant Garamond, Lora y Caveat
- SVG original para la ilustración de portada

No se necesitan frameworks, dependencias, backend ni proceso de compilación.

## Estructura

```text
.
├── index.html             # Portada y estructura del libro
├── style.css              # Identidad visual y diseño responsive
├── script.js              # Cartas, navegación y audio opcional
├── README.md              # Documentación
├── AGENTS.md              # Guía para agentes de IA
└── assets/
    └── dos-orillas.svg    # Ilustración original de portada
```

## Funcionalidades

- Portada interactiva con transición de entrada al libro.
- Cinco cartas enlazadas como capítulos de una misma historia.
- Navegación con botones, flechas del teclado y gesto horizontal táctil.
- Contador y barra de progreso de lectura.
- Cierre especial al terminar la última carta y acceso de regreso a portada.
- Música ambiental sintetizada en el navegador; empieza únicamente al pulsar el control y puede pausarse.
- Maquetación responsive, foco visible, anuncios accesibles del avance y respeto por `prefers-reduced-motion`.

## Uso y personalización

1. Abre `index.html` directamente en un navegador o sirve la carpeta con cualquier servidor estático local.
2. Modifica los textos y fechas en el arreglo `letters` de `script.js`.
3. Ajusta la paleta, tipografías, espaciado y animaciones en `style.css`.
4. Sustituye `assets/dos-orillas.svg` por una ilustración propia y actualiza la ruta y el texto alternativo en `index.html` si cambias el recurso.

La música se genera con Web Audio API y no requiere archivos de audio. Las tipografías de Google Fonts requieren conexión a internet; las fuentes de reserva del sistema permiten seguir leyendo sin conexión.

## Publicar en GitHub Pages

1. Sube estos archivos a la raíz de la rama principal del repositorio.
2. En GitHub, abre **Settings → Pages**.
3. En **Build and deployment**, selecciona **Deploy from a branch**.
4. Elige la rama principal y la carpeta **/(root)**; guarda los cambios.
5. Espera la publicación y abre la URL indicada en la sección de GitHub Pages.

El proyecto usa rutas relativas y archivos estáticos, por lo que es compatible con la publicación de proyectos y sitios de usuario en GitHub Pages.

## Créditos y atribuciones

- Textos narrativos e ilustración SVG: creación original para este proyecto.
- Tipografías: [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond), [Lora](https://fonts.google.com/specimen/Lora) y [Caveat](https://fonts.google.com/specimen/Caveat), servidas por Google Fonts.
- Inspiración conceptual: la canción «Desafiando el destino», de María Becerra. No se reproducen letras de la canción.
