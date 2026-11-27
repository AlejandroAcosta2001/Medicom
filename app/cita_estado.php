<?php
header("Content-Type: application/json");
require "proteger.php";
require "conexion.php";

$datos = json_decode(file_get_contents("php://input"), true);
$id = $datos["id"] ?? 0;
$estado = $datos["estado"] ?? "";

// Validación en PHP
if (!is_numeric($id) || $id <= 0 || !in_array($estado, ["confirmada", "atendida", "cancelada"])) {
    echo json_encode(["ok" => false, "mensaje" => "Datos no válidos"]);
    exit;
}

$sql = $pdo->prepare("SELECT estado, horario_id FROM citas WHERE id = ?");
$sql->execute([$id]);
$cita = $sql->fetch(PDO::FETCH_ASSOC);

if (!$cita) {
    echo json_encode(["ok" => false, "mensaje" => "La cita no existe"]);
    exit;
}

// Una cita cancelada ya no se puede reactivar (su horario pudo ocuparse)
if ($cita["estado"] === "cancelada") {
    echo json_encode(["ok" => false, "mensaje" => "Una cita cancelada ya no se puede modificar"]);
    exit;
}

try {
    $pdo->beginTransaction();

    $sql = $pdo->prepare("UPDATE citas SET estado = ? WHERE id = ?");
    $sql->execute([$estado, $id]);

    // Si se cancela, el horario vuelve a estar libre
    if ($estado === "cancelada") {
        $sql = $pdo->prepare("UPDATE horarios SET estado = 'libre' WHERE id = ?");
        $sql->execute([$cita["horario_id"]]);
    }

    $pdo->commit();
    echo json_encode(["ok" => true, "mensaje" => "Estado de la cita actualizado"]);
} catch (PDOException $e) {
    $pdo->rollBack();
    echo json_encode(["ok" => false, "mensaje" => "No se pudo actualizar la cita"]);
}