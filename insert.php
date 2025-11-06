<?php
ob_start();
ini_set('display_errors', 1);
error_reporting(E_ALL);

$host = '127.0.0.1';
$db   = 'torneo-biologia';
$user = 'root';
$pass = '';
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
    $pdo = new PDO($dsn, $user, $pass, $options);
} catch (PDOException $e) {
    die("❌ Error de conexión: " . $e->getMessage());
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $numero_lista = trim($_POST['numero_lista'] ?? '');
    $usuario      = trim($_POST['usuario'] ?? '');
    $curso        = trim($_POST['curso'] ?? '');

    if ($numero_lista === '' || $usuario === '' || $curso === '') {
        die("❌ Completa todos los campos");
    }

    if (!is_numeric($numero_lista)) {
        die("❌ Número de lista debe ser numérico");
    }

    try {
        $stmt = $pdo->prepare(
            "INSERT INTO usuarios (usuario, curso, numero_lista) VALUES (:usuario, :curso, :numero_lista)"
        );
        $stmt->execute([
            ':usuario' => mb_substr($usuario, 0, 150),
            ':curso'   => mb_substr($curso, 0, 150),
            ':numero_lista'  => (int)$numero_lista
        ]);

        // ✅ NUEVO PASO IMPORTANTE:
        // Después de guardar correctamente, redirigimos al menú principal (index.php)
        // y enviamos el nombre y curso como parámetros en la URL
        header("Location: index.php?usuario=" . urlencode($usuario) . "&curso=" . urlencode($curso));
        exit();

    } catch (PDOException $e) {
        die("❌ Error al insertar: " . $e->getMessage());
    }

} else {
    die("❌ Método no permitido");
}
?>
