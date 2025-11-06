<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Repaso - Huesos del Cuerpo Humano</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <button id="btnLibro">📖 Libro digital</button>

<script>
  // Cuando se hace clic, redirige al archivo libro.html
  document.getElementById("btnLibro").addEventListener("click", function() {
    window.location.href = "http://localhost/PROYECTO/libro.html"; 
    // 👆 cambia “PROYECTO” por el nombre real de tu carpeta dentro de htdocs
  });
</script>


</script>

  <h1>Repaso de Categorías</h1>

  <div id="repaso-categories">
    <h2>Selecciona una categoría para repasar:</h2>
    <ul id="categories">
      <li onclick="showImage('craneo')">Cráneo</li>
      <li onclick="showImage('brazos')">Brazos</li>
      <li onclick="showImage('columna_vertebral')">Columna Vertebral</li>
      <li onclick="showImage('costillas')">Costillas</li>
      <li onclick="showImage('manos')">Manos</li>
      <li onclick="showImage('pelvis')">Pelvis</li>
      <li onclick="showImage('piernas')">Piernas</li>
      <li onclick="showImage('pies')">Pies</li>
    </ul>
  </div>

  <div id="image-fullscreen" style="display:none;">
    <img id="fullscreen-img" src="" alt="Resumen categoría">
    <button id="volver-btn" onclick="volverCategorias()">Volver</button>
  </div>

  <div style="text-align: center; margin-top: 20px;">
    <button class="btn-accent" onclick="location.href='index.php'">REGRESAR AL MENÚ PRINCIPAL</button>
  </div>

  <script>
    const categoryImages = {
      craneo: "imagenesrepaso/CRANEO.jpg",
      brazos: "imagenesrepaso/BRAZOS.jpg",
      columna_vertebral: "imagenesrepaso/COLUMNA.jpg",
      costillas: "imagenesrepaso/COSTILLAS.jpg",
      manos: "imagenesrepaso/MANOS.jpg",
      pelvis: "imagenesrepaso/PELVIS.jpg",
      piernas: "imagenesrepaso/PIERNA.jpg",
      pies: "imagenesrepaso/PIES.jpg"
    };

    function showImage(category) {
      const imgSrc = categoryImages[category];
      if (!imgSrc) return;

      const container = document.getElementById("image-fullscreen");
      const img = document.getElementById("fullscreen-img");
      img.src = imgSrc;
      container.style.display = "flex";
      document.getElementById("categories").style.display = "none";
    }

    function volverCategorias() {
      document.getElementById("image-fullscreen").style.display = "none";
      document.getElementById("categories").style.display = "";
    }
  </script>

</body>
</html>
