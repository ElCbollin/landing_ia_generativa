# IA generativa · Imagen, audio y vídeo

Landing educativa en español para principiantes. Explica imagen, audio y vídeo con recursos guardados, sus prompts y los modelos que los crearon.

## Abrir la página

Abre `dist/index.html` en el navegador. También puedes servirla localmente desde la carpeta del proyecto:

```bash
python3 -m http.server 4173 --directory dist
```

Después abre `http://localhost:4173`. No necesita instalar paquetes ni configurar claves de API. Los enlaces de documentación abren páginas externas.

## Cómo explicar el código

| Archivo | Qué contiene | Conceptos para exponer |
|---|---|---|
| `dist/index.html` | Navegación, ejemplos, explicaciones y créditos | HTML semántico, imágenes, `audio`, `video`, `details` y botones |
| `dist/style.css` | Tema oscuro, distribución, animación y adaptación móvil | Variables CSS, Flexbox, Grid, `@keyframes` y `@media` |
| `dist/app.js` | Datos y cambio del ejemplo seleccionado | Objetos, funciones, condicionales, eventos y modificación del DOM |
| `dist/assets/` | Imágenes, audio, vídeo, logos y fuentes locales | Rutas relativas y separación de recursos |

El JavaScript está comentado en cinco bloques. La función principal es `cambiarFormato()`: recibe el tipo elegido, actualiza los textos y muestra la imagen o el reproductor correspondiente. Los controles de reproducción los proporciona el navegador. La copia de prompts usa el portapapeles; si el navegador no permite copiar, aparece una indicación para hacerlo manualmente.

## Orden sugerido para la exposición

1. Mostrar la esfera, reproducir la voz y abrir el vídeo.
2. Relacionar las secciones visibles con las etiquetas del HTML.
3. Mostrar dónde Grid crea las columnas y Flexbox organiza el menú.
4. Explicar un clic en una pestaña y seguir su llamada a `cambiarFormato()`.
5. Reducir el ancho del navegador y señalar las reglas `@media`.
6. Mostrar los modelos utilizados y explicar el papel de OpenRouter.

## Requisitos de la consigna

- HTML5, CSS3 y JavaScript, sin frameworks.
- Tema TIC: inteligencia artificial generativa.
- Audio, vídeo, animación e interacción.
- Formato landing page, Flexbox, Grid y diseño responsive.

Los ejemplos son locales: visitar la página no consume saldo de OpenRouter. Las imágenes usan Seedream 5.0 Flash; la narración, GPT Audio Mini; el vídeo, Grok Imagine Video 1.5 Lite. Los SVG de marca proceden de LobeHub Icons y conservan su licencia en `dist/assets/brands/`.

## Iconos de la interfaz

Los iconos están separados en `dist/assets/icons/`. El HTML los carga con etiquetas cortas, por ejemplo:

```html
<img class="icon" src="assets/icons/copiar.svg" alt="" width="26" height="26">
```

Cada archivo usa figuras SVG sencillas, como rectángulos, círculos y líneas. Los logos de las empresas se guardan por separado en `dist/assets/brands/`.
