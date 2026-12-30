const letters = [
  {
    roman: "I",
    date: "Una tarde de septiembre",
    dedication: "A ti, cuando todavía no sabíamos",
    title: "Antes de que todo cambiara",
    paragraphs: [
      "A veces intento recordar cuál fue exactamente el instante en que empezaste a importarme. No encuentro una fecha. Encuentro, en cambio, tu risa llegando antes que tú, una conversación que se alargó sin pedir permiso y la extraña calma de sentir que ya te conocía.",
      "Después vinieron los detalles: la manera en que mirabas por la ventana, las historias pequeñas que guardabas para el final del día. Yo empecé a guardar las mías también. Sin darme cuenta, el mundo se volvió un poco más habitable cuando estabas cerca.",
      "No sabíamos cuánto iba a cambiar. Solo éramos dos personas coincidiendo, creyendo que aquella tarde era una tarde cualquiera. Ahora sé que algunas historias comienzan así: en voz baja, antes de que uno alcance a nombrarlas."
    ],
    signoff: "Con la sorpresa de haberte encontrado,"
  },
  {
    roman: "II",
    date: "La noche del primer invierno lejos",
    dedication: "A ti, del otro lado de la distancia",
    title: "Incluso en la distancia",
    paragraphs: [
      "La primera semana lejos de ti aprendí la geografía de la espera. Supe cuánto puede durar una tarde cuando no llega tu mensaje y qué silenciosa se vuelve la habitación después de una llamada.",
      "Empecé a reconocer tu voz entre los ruidos de la calle. A contarte el día desde la parada del autobús, a dejar un espacio en cada historia para lo que habrías respondido. Los kilómetros seguían ahí, precisos en el mapa, pero ya no podían explicar todo lo que nos acercaba.",
      "No voy a fingir que no te extraño. Te extraño en las cosas sencillas: en el café que se enfría, en una canción que no puedo compartirte a tiempo, en cada cielo que quisiera señalar con el dedo. Y aun así, al terminar de hablar contigo, la noche pesa menos."
    ],
    signoff: "A un mensaje de distancia,"
  },
  {
    roman: "III",
    date: "Un martes que se pareció al futuro",
    dedication: "A ti, mientras aprendemos a esperar",
    title: "El miedo al tiempo",
    paragraphs: [
      "Hoy encontré una fotografía nuestra y tardé un momento en reconocer la ropa, el lugar, la luz de aquel día. Nosotros seguíamos siendo nosotros, pero había algo en nuestras caras que ya pertenecía a otro tiempo.",
      "Me asusta que el calendario avance sin preguntarnos. Que cambien las calles, las costumbres, incluso la forma en que pronunciamos ciertas palabras. A veces temo que un día los recuerdos se vuelvan borrosos y no consiga devolverles sus colores.",
      "Entonces recuerdo que olvidar no es lo mismo que dejar de querer. Lo que hemos vivido también está en las cosas que aprendimos, en la paciencia que nos debemos, en esta forma de seguir encontrándonos aun cuando todavía no sabemos qué viene después."
    ],
    signoff: "Con el mañana todavía abierto,"
  },
  {
    roman: "IV",
    date: "Escrita después de decir adiós",
    dedication: "A ti, en los días de ausencia",
    title: "Siempre encontrar tu camino",
    paragraphs: [
      "Hubo un día en que despedirse fue lo único que pudimos hacer. No hubo una frase perfecta ni una promesa capaz de ordenar lo que sentíamos. Solo quedó tu abrazo, y el trayecto de vuelta, demasiado largo para una ciudad tan conocida.",
      "La soledad llegó después, sin hacer ruido. Se sentó conmigo en la mesa y aprendió tus lugares: la silla que elegías, el borde de la ventana desde donde mirábamos llover. Al principio quise echarla. Después entendí que también era una manera de medir cuánto espacio habías dejado.",
      "Pero los recuerdos no son una casa cerrada. A veces son una puerta entornada, una luz que todavía cruza el pasillo. No sé cuándo volveremos a coincidir ni qué encontraremos entonces. Solo sé que, si aparece un camino, voy a mirar si también conduce hacia ti."
    ],
    signoff: "Con la esperanza doblada en el bolsillo,"
  },
  {
    roman: "V",
    date: "En algún lugar que todavía no conocemos",
    dedication: "A ti, si alguna vez llegas a leer esto",
    title: "Desafiando el destino",
    paragraphs: [
      "Llegamos hasta aquí con las manos llenas de todo lo que pasó: las primeras risas, las llamadas tarde, las despedidas que no supimos hacer más pequeñas. Nada de eso fue sencillo. Nada de eso fue en vano.",
      "No puedo prometer que el mundo deje de interponerse ni que el tiempo vuelva a ser amable. Puedo elegir, eso sí, cuidar lo que construimos. Preguntarte cómo estás. Escuchar de verdad. Hacer sitio para los días buenos y también para los que cuestan.",
      "Si alguna vez volvemos a sentarnos frente a frente, quiero que haya historias nuevas entre nosotros. Y si el camino tarda, guardaré estas páginas como prueba de que hubo algo que valió la espera: no una certeza, sino dos personas intentando elegirse, una vez más."
    ],
    signoff: "Con todo lo que todavía espero,"
  }
];

const cover = document.querySelector("#cover");
const reader = document.querySelector("#reader");
const letter = document.querySelector("#letter");
const letterNumber = document.querySelector("#letter-number");
const letterDate = document.querySelector("#letter-date");
const letterDedication = document.querySelector("#letter-dedication");
const letterHeading = document.querySelector("#letter-heading");
const letterBody = document.querySelector("#letter-body");
const letterSignoff = document.querySelector("#letter-signoff");
const pageCounter = document.querySelector("#page-counter");
const progressTrack = document.querySelector("#progress-track");
const progressFill = document.querySelector("#progress-fill");
const previousButton = document.querySelector("#previous-letter");
const nextButton = document.querySelector("#next-letter");
const liveMessage = document.querySelector("#live-message");
const soundButton = document.querySelector("#sound-toggle");

let currentPage = 0;
let isTurning = false;
let audioContext;
let ambientGain;

function renderLetter(index) {
  const entry = letters[index];
  letterNumber.textContent = `Carta ${entry.roman}`;
  letterDate.textContent = entry.date;
  letterDedication.textContent = entry.dedication;
  letterHeading.textContent = entry.title;
  letterBody.replaceChildren(...entry.paragraphs.map((text) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    return paragraph;
  }));
  letterSignoff.textContent = entry.signoff;

  if (index === letters.length - 1) {
    const farewell = document.createElement("aside");
    farewell.className = "farewell";
    farewell.innerHTML = "<strong>Y si esta fuera la última página…</strong>Gracias por llegar hasta aquí. Hay historias que no necesitan un final perfecto para merecer un lugar en la memoria. Ojalá, al cerrar este libro, te acompañe la certeza de que alguna vez alguien se quedó, aunque fuera en estas palabras.";
    letterBody.append(farewell);
  }

  const page = String(index + 1).padStart(2, "0");
  pageCounter.textContent = `${page} / ${String(letters.length).padStart(2, "0")}`;
  progressTrack.setAttribute("aria-valuenow", String(index + 1));
  progressFill.style.width = `${((index + 1) / letters.length) * 100}%`;
  previousButton.disabled = index === 0;
  nextButton.innerHTML = index === letters.length - 1
    ? "Volver a la portada <span aria-hidden=\"true\">↗</span>"
    : "Siguiente <span aria-hidden=\"true\">→</span>";
  nextButton.setAttribute("aria-label", index === letters.length - 1 ? "Volver a la portada" : "Siguiente carta");
}

function openBook() {
  currentPage = 0;
  renderLetter(currentPage);
  cover.hidden = true;
  reader.hidden = false;
  document.body.classList.add("is-reading");
  document.querySelector("#previous-letter").focus({ preventScroll: true });
}

function returnToCover() {
  reader.hidden = true;
  cover.hidden = false;
  document.body.classList.remove("is-reading");
  document.querySelector("#begin-reading").focus({ preventScroll: true });
}

function turnPage(direction) {
  if (isTurning) return;
  const target = currentPage + direction;
  if (target < 0 || target >= letters.length) return;

  isTurning = true;
  previousButton.disabled = true;
  nextButton.disabled = true;
  letter.classList.add("is-turning");

  window.setTimeout(() => {
    currentPage = target;
    renderLetter(currentPage);
    letter.classList.remove("is-turning");
    liveMessage.textContent = `Carta ${letters[currentPage].roman}: ${letters[currentPage].title}`;
    window.setTimeout(() => {
      isTurning = false;
      previousButton.disabled = currentPage === 0;
      nextButton.disabled = false;
    }, 120);
  }, 250);
}

function setSoundState(isPlaying) {
  soundButton.setAttribute("aria-pressed", String(isPlaying));
  soundButton.setAttribute("aria-label", isPlaying ? "Pausar música ambiental" : "Activar música ambiental");
  soundButton.querySelector(".sound-label").textContent = `Música: ${isPlaying ? "encendida" : "apagada"}`;
}

async function toggleAmbientSound() {
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) {
    liveMessage.textContent = "La música ambiental no está disponible en este navegador.";
    return;
  }

  try {
    if (!audioContext) {
      audioContext = new AudioContextConstructor();
      ambientGain = audioContext.createGain();
      ambientGain.gain.value = 0.035;
      ambientGain.connect(audioContext.destination);

      [110, 164.81, 220].forEach((frequency, index) => {
        const oscillator = audioContext.createOscillator();
        const voiceGain = audioContext.createGain();
        oscillator.type = index === 1 ? "triangle" : "sine";
        oscillator.frequency.value = frequency;
        voiceGain.gain.value = index === 0 ? 0.36 : 0.18;
        oscillator.connect(voiceGain);
        voiceGain.connect(ambientGain);
        oscillator.start();
      });
    }

    if (audioContext.state === "running") {
      await audioContext.suspend();
      setSoundState(false);
    } else {
      await audioContext.resume();
      setSoundState(true);
    }
  } catch (error) {
    liveMessage.textContent = "No se pudo iniciar la música ambiental. Puedes continuar leyendo sin audio.";
    console.error("No se pudo controlar el audio ambiental.", error);
  }
}

document.querySelector("#begin-reading").addEventListener("click", openBook);
document.querySelector("#back-to-cover").addEventListener("click", (event) => {
  event.preventDefault();
  returnToCover();
});
previousButton.addEventListener("click", () => turnPage(-1));
nextButton.addEventListener("click", () => {
  if (currentPage === letters.length - 1) {
    returnToCover();
    return;
  }
  turnPage(1);
});
soundButton.addEventListener("click", toggleAmbientSound);

document.addEventListener("keydown", (event) => {
  if (reader.hidden || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === "ArrowRight") {
    event.preventDefault();
    if (currentPage < letters.length - 1) turnPage(1);
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    turnPage(-1);
  } else if (event.key === "Escape") {
    returnToCover();
  }
});

let touchStartX = 0;
let touchStartY = 0;
letter.addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].clientX;
  touchStartY = event.changedTouches[0].clientY;
}, { passive: true });
letter.addEventListener("touchend", (event) => {
  const deltaX = event.changedTouches[0].clientX - touchStartX;
  const deltaY = event.changedTouches[0].clientY - touchStartY;
  if (Math.abs(deltaX) < 55 || Math.abs(deltaX) < Math.abs(deltaY) * 1.25) return;
  turnPage(deltaX < 0 ? 1 : -1);
}, { passive: true });
