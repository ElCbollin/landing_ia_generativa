'use strict';

// 1. Contenido de los ejemplos. Los archivos ya están guardados: no se llama a una API.
const imagenes = [
  {
    archivo: 'assets/plates/sphere.png',
    descripcionImagen: 'Esfera coral con anillos concéntricos, generada con IA',
    titulo: 'Un ejemplo de imagen generada con IA.',
    explicacion: 'Es una esfera con anillos concéntricos y un acabado suave. Se creó a partir de una descripción en lenguaje natural (un prompt) usando el modelo Seedream 5.0 Flash de ByteDance.',
    prompt: 'Esfera escultórica coral con anillos concéntricos sobre fondo ciruela oscuro. Luz lateral cálida, textura suave y composición central. Sin texto.'
  },
  {
    archivo: 'assets/generated/landscape.jpg',
    descripcionImagen: 'Paisaje de montañas violetas bajo un cielo melocotón, generado con IA',
    titulo: 'Un paisaje que empezó con palabras.',
    explicacion: 'Las montañas, el color y la luz de este paisaje nacieron de una descripción. Seedream 5.0 Flash interpretó la instrucción para construir esta imagen; no es una fotografía de un lugar real.',
    prompt: 'Paisaje imaginario de montañas violetas bajo un cielo melocotón. Capas suaves, luz de atardecer e ilustración editorial. Sin texto.'
  }
];

const formatos = {
  imagen: {
    credito: 'Imagen · Seedream 5.0 Flash · ByteDance',
    logo: 'assets/brands/bytedance.svg',
    enlace: 'https://openrouter.ai/bytedance-seed/seedream-5-0-flash'
  },
  audio: {
    titulo: 'Una voz creada a partir de una instrucción.',
    explicacion: 'Esta narración se generó con GPT Audio Mini, de OpenAI. El modelo reformuló el texto solicitado: puedes comparar el prompt con la transcripción de lo que realmente dice.',
    credito: 'Audio · GPT Audio Mini · OpenAI',
    logo: 'assets/brands/openai.svg',
    enlace: 'https://openrouter.ai/openai/gpt-audio-mini',
    prompt: 'Narra en español con tono cercano y pausado: Una idea puede convertirse en imagen, sonido y movimiento. Explora la inteligencia artificial generativa y descubre nuevas formas de crear'
  },
  video: {
    titulo: 'Una descripción que se convierte en movimiento.',
    explicacion: 'Una flor coral abre sus pétalos durante cinco segundos. Grok Imagine Video 1.5 Lite creó el clip a partir de una instrucción sobre la escena y la cámara. Este vídeo no tiene audio.',
    credito: 'Vídeo · Grok Imagine Video 1.5 Lite · 5 s',
    logo: 'assets/brands/grok.svg',
    enlace: 'https://openrouter.ai/x-ai/grok-imagine-video-1.5-lite',
    prompt: 'Una flor abstracta coral abre lentamente sus pétalos sobre fondo violeta. Acercamiento suave de cámara, iluminación cálida, movimiento continuo. Sin texto ni audio.'
  }
};

// 2. Referencias a los elementos que cambia JavaScript.
const pestañas = document.querySelectorAll('[data-mode]');
const panel = document.getElementById('example-panel');
const vista = document.getElementById('specimen-media');
const contenidoExtra = document.getElementById('example-extra');
const aviso = document.getElementById('media-feedback');
const detallePrompt = document.getElementById('prompt-disclosure');
const textoPrompt = document.getElementById('prompt-text');
const avisoCopia = document.getElementById('copy-feedback');
const imagenVista = document.getElementById('example-image');
const audioVista = document.getElementById('example-audio');
const videoVista = document.getElementById('example-video');
const botonImagen = document.getElementById('change-image');
let imagenActual = 0;

// 3. Actualizar el texto y mostrar solo el recurso del formato seleccionado.
function cambiarFormato(formato, indiceImagen = 0, reproducir = false) {
  const datos = formatos[formato];
  const ejemplo = formato === 'imagen' ? imagenes[indiceImagen] : datos;

  // Detener la reproducción antes de cambiar de formato.
  vista.querySelectorAll('audio, video').forEach(function (medio) {
    medio.pause();
  });

  pestañas.forEach(function (pestaña) {
    const activa = pestaña.dataset.mode === formato;
    pestaña.setAttribute('aria-selected', activa);
    pestaña.tabIndex = activa ? 0 : -1;
  });

  panel.setAttribute('aria-labelledby', 'tab-' + formato);
  document.getElementById('sample-title').textContent = ejemplo.titulo;
  document.getElementById('sample-description').textContent = ejemplo.explicacion;
  document.getElementById('specimen-caption').textContent = datos.credito;
  document.getElementById('caption-logo').src = datos.logo;
  document.getElementById('model-link').href = datos.enlace;
  document.getElementById('model-link').setAttribute('aria-label', datos.credito + ' en OpenRouter, abre otra pestaña');
  textoPrompt.textContent = ejemplo.prompt;
  detallePrompt.open = false;
  avisoCopia.textContent = '';
  aviso.textContent = '';
  contenidoExtra.hidden = formato !== 'audio';
  document.getElementById('audio-transcript').open = false;
  imagenVista.hidden = formato !== 'imagen';
  audioVista.hidden = formato !== 'audio';
  videoVista.hidden = formato !== 'video';
  botonImagen.hidden = formato !== 'imagen';
  vista.classList.toggle('audio-media', formato === 'audio');

  if (formato === 'imagen') {
    imagenActual = indiceImagen;
    imagenVista.src = ejemplo.archivo;
    imagenVista.alt = ejemplo.descripcionImagen;
    document.getElementById('next-image').src = imagenes[1 - indiceImagen].archivo;
    document.getElementById('change-image-label').textContent = indiceImagen === 0 ? 'Ver el paisaje' : 'Ver la esfera';
  }

  const recurso = formato === 'audio' ? audioVista : videoVista;

  if (reproducir && formato !== 'imagen') {
    recurso.play().catch(function () {
      aviso.textContent = 'Pulsa reproducir en el control del navegador para iniciar la muestra.';
    });
  }
}

// 4. Eventos: cambiar de pestaña con clic o con las flechas del teclado.
pestañas.forEach(function (pestaña, indice) {
  pestaña.addEventListener('click', function () {
    cambiarFormato(pestaña.dataset.mode);
    document.getElementById('contenido').scrollIntoView();
  });

  pestaña.addEventListener('keydown', function (evento) {
    const teclas = ['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp', 'Home', 'End'];
    if (!teclas.includes(evento.key)) return;
    evento.preventDefault();

    let siguiente = indice;
    if (evento.key === 'Home') siguiente = 0;
    else if (evento.key === 'End') siguiente = pestañas.length - 1;
    else if (evento.key === 'ArrowRight' || evento.key === 'ArrowDown') siguiente++;
    else siguiente--;

    siguiente = (siguiente + pestañas.length) % pestañas.length;
    cambiarFormato(pestañas[siguiente].dataset.mode);
    pestañas[siguiente].focus();
  });
});

// Los botones de las secciones llevan el ejemplo elegido a la vista principal.
document.querySelectorAll('[data-example]').forEach(function (boton) {
  boton.addEventListener('click', function () {
    const formato = boton.dataset.example;
    const indice = Number(boton.dataset.imageIndex) || 0;
    cambiarFormato(formato, indice, formato !== 'imagen');
    document.getElementById('contenido').scrollIntoView();
    panel.focus({ preventScroll: true });
  });
});

// En Imagen, alternar entre dos ejemplos generados con el mismo modelo.
botonImagen.addEventListener('click', function () {
  cambiarFormato('imagen', 1 - imagenActual);
});

// 5. Copiar el prompt y mostrar si la operación ha funcionado.
document.getElementById('copy-prompt').addEventListener('click', async function () {
  try {
    await navigator.clipboard.writeText(textoPrompt.textContent);
    avisoCopia.textContent = 'Prompt copiado. Puedes adaptarlo a tu propia idea.';
  } catch {
    avisoCopia.textContent = 'Selecciona el texto del prompt y cópialo manualmente.';
  }
});

document.addEventListener('error', function (evento) {
  if (evento.target instanceof HTMLMediaElement) {
    aviso.textContent = 'No se pudo cargar la muestra. Recarga la página y vuelve a intentarlo.';
  }
}, true);

// La orientación accesible de las pestañas sigue el cambio de diseño responsive.
const pantallaMovil = window.matchMedia('(max-width: 760px)');
function orientarPestañas() {
  document.querySelector('.format-tabs').setAttribute('aria-orientation', pantallaMovil.matches ? 'horizontal' : 'vertical');
}
orientarPestañas();
pantallaMovil.addEventListener('change', orientarPestañas);
