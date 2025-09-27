<?php

header("Content-Type: application/json");

// Configuración conexión
$servername = "localhost";
$username = "root";   // usuario por defecto en XAMPP
$password = "";       // en XAMPP está vacío por defecto
$dbname = "tienda";

// Conexión
$conn = new mysqli($servername, $username, $password, $dbname);

// Validar conexión
if ($conn->connect_error) {
    die(json_encode(["error" => "Error de conexión: " . $conn->connect_error]));
}

// Consulta
$sql = "SELECT * FROM productos";
$result = $conn->query($sql);

$productos = [];

if ($result && $result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        $productos[] = $row;
    }
}

echo json_encode($productos);
$conn->close();
