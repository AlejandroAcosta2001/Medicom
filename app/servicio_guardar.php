<?php
header("Content-Type: application/json");
require "proteger.php";
require "conexion.php";

$datos = json_decode(file_get_contents("php://input"), true);
$id = $datos["id"] ?? 0;
$nombre = trim($datos["nombre"] ?? "");
$especialidad = trim($datos["especialidad"] ?? "");
$descripcion = trim($datos["descripcion"] ?? "");
$precio = $datos["precio"] ?? "";
$disponible = !empty($datos["disponible"]) ? 1 : 0;

// Validación en PHP
if ($nombre === "" || $especialidad === "" || !is_numeric($precio) || $precio < 0) {
    echo json_encode(["ok" => false, "mensaje" => "Revisa los datos del servicio"]);
    exit;
}

if ($id) {
    $sql = $pdo->prepare("UPDATE servicios SET nombre=?, especialidad=?, descripcion=?, precio=?, disponible=? WHERE id=?");
    $sql->execute([$nombre, $especialidad, $descripcion, $precio, $disponible, $id]);
} else {
    $sql = $pdo->prepare("INSERT INTO servicios (nombre, especialidad, descripcion, precio, disponible) VALUES (?, ?, ?, ?, ?)");
    $sql->execute([$nombre, $especialidad, $descripcion, $precio, $disponible]);
}

echo json_encode(["ok" => true, "mensaje" => "Servicio guardado"]);