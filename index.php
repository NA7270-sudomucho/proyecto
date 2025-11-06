
<?php
$usuario = $_GET['usuario'] ?? '';
$curso = $_GET['curso'] ?? '';
?>


<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Trivia Avanzada: Huesos del Cuerpo Humano</title>
  <link rel="stylesheet" href="style.css" />
  <script src="script.js" defer></script>

<style>
  /* Estilos para Jugador, Puntaje y Curso */
  #infoJugadores strong {
    font-size: 22px;           /* Tamaño de letra más grande */
    color: #ffeb3b;            /* Color amarillo brillante */
    text-shadow: 1px 1px 2px #000; /* Resaltar con sombra */
  }

  /* Valores dinámicos (nombres, puntaje, curso) */
  #infoJugadores span {
    font-size: 22px;           /* Tamaño de letra más grande */
    font-weight: bold;
    color: #ffffff;            /* Color blanco para contraste */
    text-shadow: 1px 1px 3px #000; /* Resaltar más */
  }

  /* Ajuste opcional del contenedor para que destaque */
  #infoJugadores {
    background-color: rgba(0,0,0,0.5); /* Fondo semi-transparente */
    padding: 10px 20px;
    border-radius: 12px;
    display: inline-block;
  }
  /* Estilo para el título "Selecciona una categoría" */
#category-selection h2 {
  font-size: 28px;             /* Letra más grande */
  font-weight: bold;           /* Negrita */
  color: #ff5722;              /* Color naranja brillante */
  text-shadow: 2px 2px 4px #000; /* Sombra para resaltar sobre el fondo */
  margin-bottom: 20px;         /* Separación del resto del contenido */
}

</style>


</head>

<body>
  
  <h1 class="main-title">🧠 RECUERDA HUESOS DEL CUERPO HUMANO 🦴</h1>

  <!-- Información de los jugadores -->
 <div id="infoJugadores" style="text-align: center; margin-bottom: 20px;">
  <p><strong>Jugador:</strong> <span id="nombreJugador1"></span> | <strong>Puntaje:</strong> <span id="puntajeJugador1">0</span></p>
  <p><strong>Curso:</strong> <span id="curso-jugador"></span></p>
</div>


  <!-- Botón para Registrar Nuevo Usuario -->
  <div style="position: absolute; top: 20px; right: 20px;">
    <button onclick="location.href='formulario.html'">REGISTRAR NUEVO USUARIO</button>
  </div>

  <!-- Botón de repaso -->
<div style="position: absolute; top: 20px; left: 20px;">
  <button onclick="location.href='repaso.php'">REPASAR ENTES DE JUGAR</button>
</div>



  <!-- Audio de fondo del menú -->
  <audio id="audioMenu" autoplay loop>
    <source src="audio/audiomenu.mp3" type="audio/mp3">
    Tu navegador no soporta audio HTML5.
  </audio>

  <audio id="audioJuego" loop>
    <source src="audio/audiojuego.mp3" type="audio/mp3">
    Tu navegador no soporta audio HTML5.
  </audio>

  

  <!-- Selección de categorías -->
<div id="category-selection">
  <h2>Selecciona una categoría:</h2>
  <ul id="categories">
    <li onclick="startQuiz('craneo')">
      <img class="gif-categoria" src="videosmenu/CABEZA.gif" alt="Cráneo">
      <span>Cráneo</span>
    </li>

    <li onclick="startQuiz('brazos')">
      <img class="gif-categoria" src="videosmenu/BRAZO.gif" alt="Brazos">
      <span>Brazos</span>
    </li>

    <li onclick="startQuiz('columna_vertebral')">
      <img class="gif-categoria" src="videosmenu/COLUMNA.gif" alt="Columna Vertebral">
      <span>Columna Vertebral</span>
    </li>

    <li onclick="startQuiz('costillas')">
      <img class="gif-categoria" src="videosmenu/COSTILLAS.gif" alt="Costillas">
      <span>Costillas</span>
    </li>

    <li onclick="startQuiz('manos')">
      <img class="gif-categoria" src="videosmenu/MANOS.gif" alt="Manos">
      <span>Manos</span>
    </li>

    <li onclick="startQuiz('pelvis')">
      <img class="gif-categoria" src="videosmenu/PELVIS.gif" alt="Pelvis">
      <span>Pelvis</span>
    </li>

    <li onclick="startQuiz('piernas')">
      <img class="gif-categoria" src="videosmenu/PIERNAS.gif" alt="Piernas">
      <span>Piernas</span>
    </li>

    <li onclick="startQuiz('pies')">
      <img class="gif-categoria" src="videosmenu/PIES.gif" alt="Pies">
      <span>Pies</span>
    </li>
  </ul>
</div>


  <!-- Contenedor del quiz -->
  <div id="quiz-container" class="hidden">
    <div class="quiz-fullscreen">
      <h2 id="category-title"></h2>
      <img id="category-image" src="" alt="Imagen de categoría" />

      <div id="score-bar">
       </span> | ⏳ Tiempo: <span id="time">30</span>s
      </div>

      <div id="question-container">
        <p id="question-text"></p>
        
        <!-- 🔹 Aquí se mostrará la imagen de cada pregunta -->
        <!-- Cuando quieras agregar imagen a una pregunta, en script.js dentro del objeto de preguntas agrega: -->
        <!-- image: "img/nombre-de-imagen.png" -->
        <img id="question-image" src="" alt="Imagen de la pregunta"
             style="max-width: 250px; display: none; margin: 10px auto;" />

        <ul id="answer-options"></ul>
      </div>

      <div class="button-group">
        <button id="next-button" class="hidden">Siguiente Pregunta</button>
        <button id="change-category-button" class="hidden">Regresar al Menú</button>
      </div>
    </div>
  </div>

  <!-- Script para mostrar jugadores -->
 <script>
  // Capturar datos del formulario enviados por URL
  const urlParams = new URLSearchParams(window.location.search);
  const jugador1Param = urlParams.get('usuario'); // ⚠️ se envía desde insert.php
  const cursoParam = urlParams.get('curso');

  if (jugador1Param && cursoParam) {
    // Guardar en localStorage
    localStorage.setItem("jugador1", jugador1Param);
    localStorage.setItem("curso", cursoParam);

    // Actualizar pantalla inmediatamente
    document.getElementById('nombreJugador1').textContent = jugador1Param;
    document.getElementById('curso-jugador').textContent = cursoParam;
  }

  // Mostrar datos guardados si ya existen en localStorage
  window.addEventListener("DOMContentLoaded", () => {
    const jugador1 = localStorage.getItem("jugador1");
    const curso = localStorage.getItem("curso");

    if (jugador1 && curso) {
      document.getElementById('nombreJugador1').textContent = jugador1;
      document.getElementById('curso-jugador').textContent = curso;
    } else {
      document.getElementById('nombreJugador1').textContent = "Sin registro";
      document.getElementById('curso-jugador').textContent = "-";
    }
  });
</script>
