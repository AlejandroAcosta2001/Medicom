<?php
header("Content-Type: application/json");
require "proteger.php";
require "conexion.php";

$datos = json_decode(file_get_contents("php://input"), true);
$id = $datos["id"] ?? 0;

// Validación en PHP
if (!is_numeric($id) || $id <= 0) {
    echo json_encode(["ok" => false, "mensaje" => "Servicio no válido"]);
    exit;
}

$sql = $pdo->prepare("SELECT COUNT(*) FROM horarios WHERE servicio_id = ?");
$sql->execute([$id]);

if ($sql->fetchColumn() > 0) {
    echo json_encode(["ok" => false, "mensaje" => "Este servicio tiene horarios. Quita la casilla Disponible en lugar de eliminarlo"]);
    exit;
}

$sql = $pdo->prepare("DELETE FROM servicios WHERE id = ?");
$sql->execute([$id]);

echo json_encode(["ok" => true, "mensaje" => "Servicio eliminado"]);