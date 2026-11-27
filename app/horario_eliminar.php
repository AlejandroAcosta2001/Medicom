<?php
header("Content-Type: application/json");
require "proteger.php";
require "conexion.php";

$datos = json_decode(file_get_contents("php://input"), true);
$id = $datos["id"] ?? 0;

if (!is_numeric($id) || $id <= 0) {
    echo json_encode(["ok" => false, "mensaje" => "Horario no válido"]);
    exit;
}

try {
    $sql = $pdo->prepare("DELETE FROM horarios WHERE id = ? AND estado = 'libre'");
    $sql->execute([$id]);

    if ($sql->rowCount() > 0) {
        echo json_encode(["ok" => true, "mensaje" => "Horario eliminado"]);
    } else {
        echo json_encode(["ok" => false, "mensaje" => "No se puede eliminar un horario ocupado"]);
    }
} catch (PDOException $e) {
    echo json_encode(["ok" => false, "mensaje" => "Este horario tiene citas registradas, no se puede eliminar"]);
}