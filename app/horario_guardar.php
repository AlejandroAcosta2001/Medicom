<?php
header("Content-Type: application/json");
require "proteger.php";
require "conexion.php";

$datos = json_decode(file_get_contents("php://input"), true);
$id = $datos["id"] ?? 0;
$servicio_id = $datos["servicio_id"] ?? 0;
$fecha = $datos["fecha"] ?? "";
$hora = $datos["hora"] ?? "";
$estado = $datos["estado"] ?? "libre";

// Validación en PHP
$f = DateTime::createFromFormat("Y-m-d", $fecha);
$h = DateTime::createFromFormat("H:i", $hora);

if (!is_numeric($servicio_id) || $servicio_id <= 0
    || !$f || $f->format("Y-m-d") !== $fecha
    || !$h || $h->format("H:i") !== $hora
    || !in_array($estado, ["libre", "ocupado"])) {
    echo json_encode(["ok" => false, "mensaje" => "Revisa los datos del horario"]);
    exit;
}
if ($id && $estado === "libre") {
    $sql = $pdo->prepare("SELECT COUNT(*) FROM citas WHERE horario_id = ? AND estado != 'cancelada'");
    $sql->execute([$id]);
    if ($sql->fetchColumn() > 0) {
        echo json_encode(["ok" => false, "mensaje" => "Este horario tiene una cita activa, cancela la cita primero"]);
        exit;
    }
}
try {
    if ($id) {
        $sql = $pdo->prepare("UPDATE horarios SET servicio_id=?, fecha=?, hora=?, estado=? WHERE id=?");
        $sql->execute([$servicio_id, $fecha, $hora, $estado, $id]);
    } else {
        $sql = $pdo->prepare("INSERT INTO horarios (servicio_id, fecha, hora, estado) VALUES (?, ?, ?, ?)");
        $sql->execute([$servicio_id, $fecha, $hora, $estado]);
    }
    echo json_encode(["ok" => true, "mensaje" => "Horario guardado"]);
} catch (PDOException $e) {
    echo json_encode(["ok" => false, "mensaje" => "Ese horario ya existe para este servicio"]);
}