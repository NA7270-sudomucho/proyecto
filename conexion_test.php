<?php
$host = '127.0.0.1';
$db   = 'torneo-biologia'; // o torneo_biologia si la renombraste
$user = 'root';
$pass = ''; // cambia si tienes contraseña
$charset = 'utf8mb4';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$db;charset=$charset", $user, $pass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION
    ]);
    echo "✅ Conexión correcta a la base de datos: $db";
} catch (PDOException $e) {
    echo "❌ Error conexión: " . $e->getMessage();
}
