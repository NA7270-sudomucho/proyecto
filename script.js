// script.js (REEMPLAZAR TODO ESTE ARCHIVO con este contenido)

// 🔹 Variables globales y configuración
const imageURLs = {
  craneo: "img/imgcraneo.png",
  brazos: "img/imgbrazos.png",
  piernas: "img/imgpiernas.png",
  pies: "img/imgpies.png",
  columna_vertebral: "img/imgcolumna.png",
  costillas: "img/imgcostillas.png",
  manos: "img/imgmanos.png",
  pelvis: "img/imgpelvis.png"
};

let score = 0;
let currentQuestion = 0;
let currentCategory = '';
let timerInterval;
let timeRemaining = 10;

// Jugadores / estado VS
let jugador1 = localStorage.getItem("jugador1") || "Jugador 1";
let jugador2 = localStorage.getItem("jugador2") || "Jugador 2";
let curso = localStorage.getItem("curso") || "";

let puntajeJ1 = 0;
let puntajeJ2 = 0;
let turnoActual = localStorage.getItem("turno") || "jugador1";

// Helper seguro para actualizar texto de un elemento (evita errores si no existe)
function setTextSafe(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

/* -------------------
   Preguntas (sin cambios)
   ------------------- */
const questions = {
  craneo: [
    { 
        question: "¿Cuál es la función principal del hueso temporal en el cráneo?",
        options: [
            "Proteger el cerebro y contener el oído medio e interno",
            "Formar la estructura de la mandíbula",
            "Conectar el cráneo con la columna vertebral",
            "Soportar el peso del rostro"
        ], 
        correct: 0 
    },
    { 
        question: "¿Cuál de los siguientes huesos NO forma parte del neurocráneo?",
        options: ["Frontal", "Parietal", "Maxilar", "Occipital"], 
        correct: 2 
    },
    { 
        question: "¿Cómo se llama la articulación que conecta el cráneo con la columna vertebral?",
        options: ["Articulación temporomandibular", "Atlantooccipital", "Suturas sagitales", "Coronales"], 
        correct: 1 
    },
    // ← Nueva pregunta añadida
    { 
        question: "¿Qué órgano protege el hueso frontal?",
        options: [
            "Cerebro",
            "Corazón",
            "Pulmones",
            "Hígado"
        ],
        correct: 1
    },
    // Categoría: Cráneo
{ question: "¿Cuál es el hueso que forma la parte posterior e inferior del cráneo?", 
  options: ["Occipital", "Temporal", "Parietal", "Esfenoides"], 
  correct: 0 },

{ question: "¿Qué estructura pasa por el foramen magno del cráneo?", 
  options: ["La médula espinal", "El nervio óptico", "La arteria carótida interna", "El seno sagital superior"], 
  correct: 0 },

{ question: "¿Qué hueso del cráneo contiene el oído interno?", 
  options: ["Temporal", "Parietal", "Occipital", "Frontal"], 
  correct: 0 },

{ question: "¿Qué sutura separa los huesos parietales del frontal?", 
  options: ["Sutura coronal", "Sutura sagital", "Sutura lambdoidea", "Sutura escamosa"], 
  correct: 0 },

{ question: "¿Qué hueso del cráneo tiene forma de mariposa y se encuentra en la base?", 
  options: ["Esfenoides", "Etmoides", "Temporal", "Occipital"], 
  correct: 0 },

{ question: "¿Qué hueso contiene las cavidades que forman parte de la nariz?", 
  options: ["Etmoides", "Frontal", "Maxilar", "Nasal"], 
  correct: 0 },

{ question: "¿Cómo se llama la articulación que une el cráneo con la mandíbula?", 
  options: ["Articulación temporomandibular", "Sutura coronal", "Sutura esfenoidal", "Sutura occipital"], 
  correct: 0 }

      
],


  brazos: [
    { question: "¿Qué hueso del brazo se articula directamente con la escápula en la articulación del hombro?",
      options: ["Radio", "Húmero", "Cúbito", "Clavícula"], correct: 1 },
    { question: "¿Cuál es el hueso largo que forma la parte medial del antebrazo?",
      options: ["Radio", "Escápula", "Cúbito", "Húmero"], correct: 2 },
    { question: "¿Qué hueso del brazo participa en la articulación del codo pero no en la del hombro?",
      options: ["Clavícula", "Escápula", "Radio", "Húmero"], correct: 2 },
          { 
      question: "¿Qué hueso del antebrazo se encuentra del lado del pulgar?", 
      options: ["Radio", "Cúbito", "Húmero", "Clavícula"], 
      correct: 0 
    },
    { 
      question: "¿Cuál es la función principal del húmero?", 
      options: ["Unir el hombro con el codo", "Proteger el corazón", "Formar el antebrazo", "Sostener los músculos del cuello"], 
      correct: 0 
    },
    { 
      question: "¿Con qué hueso del hombro se articula el húmero?", 
      options: ["Escápula", "Clavícula", "Cúbito", "Radio"], 
      correct: 0 
    },
    { 
      question: "¿Qué hueso forma la parte lateral del antebrazo?", 
      options: ["Radio", "Cúbito", "Húmero", "Escápula"], 
      correct: 0 
    },
    { 
      question: "¿Dónde se encuentra la tróclea del húmero?", 
      options: ["En la parte distal del húmero", "En el extremo proximal del húmero", "En el radio", "En la escápula"], 
      correct: 0 
    },
    { 
      question: "¿Qué articulación une el húmero con el cúbito y el radio?", 
      options: ["Articulación del codo", "Articulación del hombro", "Articulación radiocarpiana", "Articulación acromioclavicular"], 
      correct: 0 
    }

  ],
  piernas: [
    { question: "¿Qué hueso de la pierna soporta la mayor parte del peso del cuerpo?",
      options: ["Peroné", "Tibia", "Fémur", "Calcáneo"], correct: 1 },
    { question: "¿Cuál es la función principal del fémur?",
      options: ["Conectar la pelvis con la tibia","Formar la rodilla","Soportar el peso y permitir la locomoción","Proteger los nervios de la pierna"], correct: 2 },
    { question: "¿Dónde se encuentra el hueso denominado 'rótula'?",
      options: ["En la rodilla", "En el tobillo", "En el muslo", "En la pelvis"], correct: 0 },
      { question: "¿Qué hueso forma la parte medial de la pierna?", options: ["Tibia", "Peroné", "Fémur", "Calcáneo"], correct: 0 },
{ question: "¿Dónde se articula la tibia con el fémur?", options: ["Rodilla", "Cadera", "Tobillo", "Pelvis"], correct: 0 },
{ question: "¿Cuál es la función del peroné?", options: ["Sostener músculos de la pierna", "Soportar todo el peso", "Proteger el corazón", "Formar la rodilla"], correct: 0 },
{ question: "¿Qué hueso forma el talón?", options: ["Calcáneo", "Astrágalo", "Metatarso", "Falanges"], correct: 0 },
{ question: "¿Cuántos huesos hay en la pierna humana (sin contar pie)?", options: ["2", "3", "4", "5"], correct: 0 },
{ question: "¿Cuál es el hueso más largo del cuerpo?", options: ["Fémur", "Tibia", "Peroné", "Húmero"], correct: 0 }

  ],
  pies: [
    { question: "¿Cuál es el hueso más grande del pie?", options: ["Astrágalo", "Calcáneo", "Metatarso", "Falanges"], correct: 1 },
    { question: "¿Qué función tienen los huesos metatarsianos?",
      options: ["Formar el talón", "Soportar el arco del pie y permitir movimiento", "Conectar el pie con la pierna", "Proteger los dedos"], correct: 1 },
    { question: "¿Cuántos huesos forman el tarso?", options: ["5", "7", "9", "12"], correct: 1 },
    // Categoría: Pies
{ question: "¿Cuál es el hueso más grande del pie?", 
  options: ["Astrágalo", "Calcáneo", "Metatarso", "Falanges"], 
  correct: 1 },

{ question: "¿Qué función tienen los huesos metatarsianos?", 
  options: ["Formar el talón", "Soportar el arco del pie y permitir movimiento", "Conectar el pie con la pierna", "Proteger los dedos"], 
  correct: 1 },

{ question: "¿Cuántos huesos forman el tarso?", 
  options: ["5", "7", "9", "12"], 
  correct: 1 },

{ question: "¿Qué hueso del pie se articula con la tibia y el peroné?", 
  options: ["Astrágalo", "Calcáneo", "Navicular", "Cuboides"], 
  correct: 0 },

{ question: "¿Cuál es el hueso que forma el talón?", 
  options: ["Calcáneo", "Astrágalo", "Metatarso", "Falanges"], 
  correct: 0 },

{ question: "¿Qué huesos forman los dedos del pie?", 
  options: ["Falanges", "Metatarsianos", "Tarsianos", "Cuboides"], 
  correct: 0 },

{ question: "¿Qué hueso conecta el pie con la pierna?", 
  options: ["Astrágalo", "Calcáneo", "Metatarso", "Navicular"], 
  correct: 0 }

  ],
  columna_vertebral: [
    { question: "¿Cuántas vértebras forman la columna vertebral humana adulta?", options: ["24", "26", "33", "30"], correct: 1 },
    { question: "¿Qué región de la columna vertebral contiene las vértebras cervicales?", options: ["Parte superior del cuello", "Zona lumbar", "Región torácica", "Sacra"], correct: 0 },
    { question: "¿Cuál es la función principal de los discos intervertebrales?",
      options: ["Unir las vértebras y permitir flexibilidad", "Proteger la médula espinal", "Soportar el peso del cráneo", "Conectar la columna con la pelvis"], correct: 0 },
      // Categoría: Columna Vertebral
{ question: "¿Cuántas vértebras cervicales tiene el ser humano?", 
  options: ["5", "7", "9", "12"], 
  correct: 1 },

{ question: "¿Cuál es la función principal de las vértebras lumbares?", 
  options: ["Sostener la cabeza", "Proteger la médula espinal", "Soportar el peso del tronco", "Permitir el movimiento del cuello"], 
  correct: 2 },

{ question: "¿Qué vértebra sostiene el peso del cráneo?", 
  options: ["Atlas", "Axis", "Cervical 3", "Lumbar 1"], 
  correct: 0 },

{ question: "¿Qué parte de la columna tiene la función de absorber impactos y permitir flexibilidad?", 
  options: ["Discos intervertebrales", "Apófisis espinosas", "Cuerpo vertebral", "Arco vertebral"], 
  correct: 0 },

{ question: "¿Cuántas vértebras forman la región torácica?", 
  options: ["12", "7", "5", "9"], 
  correct: 0 },

{ question: "¿Qué vértebra permite el giro de la cabeza?", 
  options: ["Axis", "Atlas", "Cervical 3", "Lumbar 2"], 
  correct: 0 },

{ question: "¿Cuál es la vértebra que conecta la columna con el sacro?", 
  options: ["Lumbar 5", "Lumbar 1", "Torácica 12", "Cervical 7"], 
  correct: 0 }

  ],
  costillas: [
    { question: "¿Cuántas costillas verdaderas tiene el ser humano y por qué se llaman así?",
      options: ["7, porque se unen directamente al esternón", "5, porque no se unen al esternón", "12, porque protegen el corazón", "14, porque son las más largas"], correct: 0 },
    { question: "¿Qué característica distingue a las costillas flotantes?",
      options: ["No se unen al esternón ni a otras costillas", "Son las más cortas", "Se articulan con la clavícula", "Forman parte del abdomen"], correct: 0 },
    { question: "¿Cuál es la función principal de la caja torácica?",
      options: ["Proteger órganos vitales como el corazón y pulmones", "Sostener la cabeza", "Conectar la columna vertebral con las extremidades", "Almacenar calcio"], correct: 0 },
      // Categoría: Costillas
{ question: "¿Qué costillas se articulan solo con las vértebras y no con el esternón?", 
  options: ["Flotantes", "Verdaderas", "Falsas", "Axilares"], 
  correct: 0 },

{ question: "¿Cuál es la función de los espacios intercostales?", 
  options: ["Permitir la expansión pulmonar", "Proteger el corazón", "Sostener la columna vertebral", "Formar el abdomen"], 
  correct: 0 },

{ question: "¿Qué músculos se encuentran en los espacios intercostales?", 
  options: ["Intercostales", "Pectorales", "Dorsales", "Trapecio"], 
  correct: 0 },

{ question: "¿Qué costillas se consideran verdaderas?", 
  options: ["Las primeras 7 pares", "Las últimas 5 pares", "Las flotantes", "Todas las del lado derecho"], 
  correct: 0 },

{ question: "¿Qué costillas se denominan flotantes y por qué?", 
  options: ["11 y 12, porque no se unen al esternón", "1 y 2, porque son cortas", "3 y 4, porque son largas", "5 y 6, porque se articulan solo con vértebras"], 
  correct: 0 },

{ question: "¿Cuál es la relación de las costillas con la respiración?", 
  options: ["Facilitan la expansión y contracción de la caja torácica", "Protegen la médula espinal", "Sostienen la cabeza", "Forman la pelvis"], 
  correct: 0 },

{ question: "¿Qué estructuras pasan por los surcos costales de las costillas?", 
  options: ["Vasos sanguíneos y nervios intercostales", "Músculos intercostales", "Ligamentos esternales", "Tendones del diafragma"], 
  correct: 0 }

  ],
  manos: [
    { question: "¿Cuántos huesos componen el carpo de la mano?", options: ["6", "8", "10", "12"], correct: 1 },
    { question: "¿Cuál es el hueso más largo de la mano?", options: ["Metacarpos", "Falanges proximales", "Falanges medias", "Falanges distales"], correct: 0 },
    { question: "¿Qué huesos forman la base de los dedos?", options: ["Carpianos", "Metacarpos", "Falanges", "Escápula"], correct: 1 },
    // Categoría: Manos
{ question: "¿Qué hueso del carpo se articula con el radio?", 
  options: ["Escafoides", "Semilunar", "Pisiforme", "Trapecio"], 
  correct: 0 },

{ question: "¿Cuál es el hueso más pequeño del carpo?", 
  options: ["Pisiforme", "Hamato", "Trapezoide", "Escafoides"], 
  correct: 0 },

{ question: "¿Qué huesos forman la base de los dedos?", 
  options: ["Metacarpos", "Falanges", "Carpianos", "Sesamoideos"], 
  correct: 0 },

{ question: "¿Qué hueso carpiano tiene forma de cuña y se encuentra en la parte medial de la muñeca?", 
  options: ["Hueso ganchoso (Hamato)", "Trapecio", "Trapezoide", "Semilunar"], 
  correct: 0 },

{ question: "¿Qué huesos de la mano participan en la formación de la articulación de la muñeca?", 
  options: ["Escafoides, Semilunar, Piramidal y Pisiforme", "Metacarpos y Falanges", "Trapecio y Trapezoide", "Hamato y Trapecio"], 
  correct: 0 },

{ question: "¿Cuál es la función de los huesos sesamoideos de la mano?", 
  options: ["Proteger tendones y mejorar la mecánica de la articulación", "Conectar la mano con el antebrazo", "Soportar el peso del cuerpo", "Formar el arco de la mano"], 
  correct: 0 },

{ question: "¿Qué hueso del carpo es más propenso a fracturarse al caer sobre la mano extendida?", 
  options: ["Escafoides", "Pisiforme", "Semilunar", "Hamato"], 
  correct: 0 }

  ],
  pelvis: [
    { question: "¿Qué huesos forman la pelvis ósea?", options: ["Iliaco, isquion y pubis", "Fémur, tibia y peroné", "Sacrum y cóccix", "Escápula y clavícula"], correct: 0 },
    { question: "¿Cuál es la función principal de la pelvis en el cuerpo humano?",
      options: ["Soportar el peso de la parte superior y proteger órganos pélvicos", "Permitir la locomoción", "Proteger la médula espinal", "Conectar la columna con los brazos"], correct: 0 },
    { question: "¿Cómo se llama la articulación donde se une la pelvis con el fémur?", options: ["Articulación coxofemoral", "Articulación sacroilíaca", "Articulación del codo", "Articulación temporomandibular"], correct: 0 },
    // Categoría: Pelvis
{ question: "¿Qué hueso de la pelvis se articula con el fémur en la coxofemoral?", 
  options: ["Ilion", "Isquion", "Pubis", "Sacrum"], 
  correct: 0 },

{ question: "¿Qué estructura separa la pelvis mayor de la pelvis menor?", 
  options: ["Línea terminal", "Sínfisis púbica", "Espina ilíaca", "Cóccix"], 
  correct: 0 },

{ question: "¿Cuál es la función principal de la pelvis?", 
  options: ["Soportar peso y proteger órganos pélvicos", "Proteger el corazón", "Formar la columna vertebral", "Articular los hombros"], 
  correct: 0 },

{ question: "¿Qué hueso forma la parte posterior de la pelvis?", 
  options: ["Sacrum", "Ilion", "Pubis", "Isquion"], 
  correct: 0 },

{ question: "¿Qué ligamento conecta la pelvis con el sacro?", 
  options: ["Ligamento sacroilíaco", "Ligamento iliolumbar", "Ligamento pubofemoral", "Ligamento inguinal"], 
  correct: 0 },

{ question: "¿Qué diferencia existe entre pelvis masculina y femenina?", 
  options: ["Angulo subpúbico más amplio en la mujer", "Tamaño más pequeño en la mujer", "Sacrum más largo en la mujer", "Ilion más estrecho en la mujer"], 
  correct: 0 },

{ question: "¿Qué hueso pélvico contribuye al borde de la escotadura ciática mayor?", 
  options: ["Isquion", "Pubis", "Ilion", "Sacrum"], 
  correct: 0 }

  ]
  
};
function mezclarPreguntas(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Botón oculto para desbloquear audio en navegadores que bloquean autoplay
const playAudioBtn = document.createElement("button");
playAudioBtn.id = "playAudioBtn";
playAudioBtn.style.display = "none";
playAudioBtn.textContent = "Play Audio"; // no se mostrará
document.body.appendChild(playAudioBtn);

playAudioBtn.addEventListener("click", () => {
    const audioJuego = document.getElementById("audioJuego");
    if (audioJuego) audioJuego.play();
    playAudioBtn.style.display = "none"; // ocultar el botón
});

/* -------------------
   startQuiz (actualizado para usar IDs correctos)
   ------------------- */
function startQuiz(category) {
  currentCategory = category;
  currentQuestion = 0;
  score = 0;

    // 🔀 Mezclar preguntas antes de empezar el quiz
  if (questions && questions[category]) {
      questions[category] = mezclarPreguntas(questions[category]);
  }

  // actualizar DOM con nombres/puntajes/turno (IDs que deben existir en HTML)
  setTextSafe("curso-jugador", curso);
  setTextSafe("nombreJugador1", jugador1);
  setTextSafe("nombreJugador2", jugador2);
  setTextSafe("turnoActual", (turnoActual === "jugador1") ? jugador1 : jugador2);
  setTextSafe("puntajeJugador1", puntajeJ1);
  setTextSafe("puntajeJugador2", puntajeJ2);

  

  // Ocultar menú y mostrar quiz
  const catSel = document.getElementById("category-selection");
  if (catSel) catSel.classList.add("hidden");

  const quiz = document.getElementById("quiz-container");
  if (quiz) quiz.classList.remove("hidden");

  const title = document.getElementById("category-title");
  if (title) title.textContent = category.charAt(0).toUpperCase() + category.slice(1).replace("_", " ");

  const img = document.getElementById("category-image");
  if (img) img.src = imageURLs[category] || "";

  const scoreBar = document.getElementById("score-bar");
  if (scoreBar) scoreBar.style.display = "block";

  setTextSafe("score", score);

  showQuestion();
  startTimer();

  // audio switch
  // Pausar audio del menú
// Detener audio del menú
const audioMenu = document.getElementById("audioMenu");
if (audioMenu) {
    audioMenu.pause();
    audioMenu.currentTime = 0;
}

// Reproducir audio del quiz
const audioJuego = document.getElementById("audioJuego");
if (audioJuego) {
    // Forzar reproducción tras la interacción del clic
    audioJuego.currentTime = 0;
    const playPromise = audioJuego.play();
    if (playPromise !== undefined) {
        playPromise.catch(() => {
            // Si falla, se reproduce al primer clic del usuario
            document.body.addEventListener("click", function handler() {
                audioJuego.play().catch(()=>{});
                document.body.removeEventListener("click", handler);
            });
        });
    }
}



}

/* -------------------
   Temporizador, muestra pregunta, etc. (igual que tenías, con pocos cambios)
   ------------------- */
function startTimer() {
  timeRemaining = 14;
  setTextSafe("time", timeRemaining);
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    timeRemaining--;
    setTextSafe("time", timeRemaining);
    if (timeRemaining <= 0) {
      clearInterval(timerInterval);
      disableOptions();
      showCorrectAnswer();
      const nextBtn = document.getElementById("next-button");
      if (nextBtn) nextBtn.classList.remove("hidden");
    }
  }, 1000);
}

function finalizarQuiz() {
  // Detener audio del juego
  const audioJuego = document.getElementById("audioJuego");
  if(audioJuego){
      audioJuego.pause();
      audioJuego.currentTime = 0;
  }

  // Mostrar mensaje o regresar al menú
  alert("¡Has terminado el quiz!");
  regresarAlMenu(); // si tienes esta función para volver al menú
}


function showQuestion() {
  const question = questions[currentCategory][currentQuestion];
  const optionsContainer = document.getElementById("answer-options");
  if (!question || !optionsContainer) return;
  setTextSafe("question-text", question.question);
  optionsContainer.innerHTML = "";
  question.options.forEach((option, index) => {
    const li = document.createElement("li");
    li.textContent = option;
    li.onclick = () => checkAnswer(index, question.correct);
    li.style.pointerEvents = "auto";
    li.style.backgroundColor = "#e3f2fd";
    optionsContainer.appendChild(li);
  });
  const nextBtn = document.getElementById("next-button");
  if (nextBtn) nextBtn.classList.add("hidden");
  const changeBtn = document.getElementById("change-category-button");
  if (changeBtn) changeBtn.classList.add("hidden");
}

function disableOptions() {
  const options = document.getElementById("answer-options").children;
  for (let option of options) {
    option.style.pointerEvents = "none";
  }
}

function showCorrectAnswer() {
  const options = document.getElementById("answer-options").children;
  const correct = questions[currentCategory][currentQuestion].correct;
  for (let i = 0; i < options.length; i++) {
    if (i === correct) {
      options[i].style.backgroundColor = "green";
      options[i].style.color = "white";
    }
  }
}

/* -------------------
   checkAnswer: actualiza puntajes usando los IDs CORRECTOS
   ------------------- */
function checkAnswer(selected, correct) {
  clearInterval(timerInterval);
  disableOptions();

  const options = document.getElementById("answer-options").children;
  if (selected === correct) {
    options[selected].style.backgroundColor = "green";
    options[selected].style.color = "white";

    // Solo Jugador 1
    puntajeJ1 += 10;
    setTextSafe("puntajeJugador1", puntajeJ1);
  } else {
    options[selected].style.backgroundColor = "red";
    options[selected].style.color = "white";
    showCorrectAnswer();
  }

  // Mostrar botón siguiente
  const nextBtn = document.getElementById("next-button");
  if (nextBtn) nextBtn.classList.remove("hidden");
}

/* -------------------
   nextQuestion: avanza y cambia turno
   ------------------- */
function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < questions[currentCategory].length) {
    showQuestion();
    startTimer();

    // Cambiar de turno y mostrar en DOM
    turnoActual = (turnoActual === "jugador1") ? "jugador2" : "jugador1";
    localStorage.setItem("turno", turnoActual);
    setTextSafe("turnoActual", (turnoActual === "jugador1") ? jugador1 : jugador2);

  } else {
    const audioJuego = document.getElementById("audioJuego");
    if (audioJuego) { audioJuego.pause(); audioJuego.currentTime = 0; }

    setTextSafe("question-text", "¡Has completado esta categoría!");
    const optionsContainer = document.getElementById("answer-options");
    if (optionsContainer) optionsContainer.innerHTML = "";
    const nextBtn = document.getElementById("next-button");
    if (nextBtn) nextBtn.classList.add("hidden");
    const changeBtn = document.getElementById("change-category-button");
    if (changeBtn) changeBtn.classList.remove("hidden");

    // Mostrar ganador (opcional)
    // mostrarGanador(); // puedes descomentar y crear la función si quieres
  }
}

/* -------------------
   changeCategory: volver al menú
   ------------------- */
function changeCategory() {
  clearInterval(timerInterval);
  const quiz = document.getElementById("quiz-container");
  if (quiz) quiz.classList.add("hidden");
  const catSel = document.getElementById("category-selection");
  if (catSel) catSel.classList.remove("hidden");
  const scoreBar = document.getElementById("score-bar");
  if (scoreBar) scoreBar.style.display = "none";

  // reset puntajes (si quieres resetearlos al volver al menú)
  puntajeJ1 = 0;
  puntajeJ2 = 0;
  setTextSafe("puntajeJugador1", puntajeJ1);
  setTextSafe("puntajeJugador2", puntajeJ2);
  localStorage.setItem("turno", "jugador1");
  turnoActual = "jugador1";
  setTextSafe("turnoActual", jugador1);
}

/* -------------------
   Event listeners para botones (seguro con checks)
   ------------------- */
const nb = document.getElementById("next-button");
if (nb) nb.onclick = nextQuestion;
const cb = document.getElementById("change-category-button");
if (cb) cb.onclick = changeCategory;

