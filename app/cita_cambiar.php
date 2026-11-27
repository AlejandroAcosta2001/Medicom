<?php
header("Content-Type: application/json");
require "conexion.php";
date_default_timezone_set("America/Mexico_City");

// Si algo no se cumple: deshace lo hecho, avisa y termina
function rechazar($pdo, $mensaje) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }
    echo json_encode(["ok" => false, "mensaje" => $mensaje]);
    exit;
}

$datos = json_decode(file_get_contents("php://input"), true);
$folio = strtoupper(trim($datos["folio"] ?? ""));
$contacto = trim($datos["contacto"] ?? "");
$nuevo_id = $datos["horario_nuevo_id"] ?? 0;

if ($folio === "" || $contacto === "" || !is_numeric($nuevo_id) || $nuevo_id <= 0) {
    rechazar($pdo, "Faltan datos para cambiar la cita");
}

try {
    $pdo->beginTransaction();

    // La cita actual (FOR UPDATE la bloquea mientras se hace el cambio)
    $sql = $pdo->prepare("SELECT c.id, c.estado, c.horario_id, h.fecha, h.hora, h.servicio_id
                          FROM citas c
                          JOIN horarios h ON h.id = c.horario_id
                          WHERE c.folio = ? AND c.contacto = ? FOR UPDATE");
    $sql->execute([$folio, $contacto]);
    $cita = $sql->fetch(PDO::FETCH_ASSOC);

    if (!$cita) {
        rechazar($pdo, "No encontramos una cita con ese folio y ese contacto");
    }

    // Regla: solo citas confirmadas
    if ($cita["estado"] !== "confirmada") {
        rechazar($pdo, "Esta cita ya no se puede cambiar");
    }

    // Regla: una sola vez
    $sql = $pdo->prepare("SELECT COUNT(*) FROM cambios_cita WHERE cita_id = ?");
    $sql->execute([$cita["id"]]);
    if ($sql->fetchColumn() > 0) {
        rechazar($pdo, "Esta cita ya se cambió una vez");
    }

    // Regla: al menos 24 horas de anticipación
    $faltan = strtotime($cita["fecha"] . " " . $cita["hora"]) - time();
    if ($faltan < 24 * 60 * 60) {
        rechazar($pdo, "Solo se puede cambiar con al menos 24 horas de anticipación");
    }

    // El nuevo horario
    if ($nuevo_id == $cita["horario_id"]) {
        rechazar($pdo, "Elige un horario distinto al actual");
    }

    $sql = $pdo->prepare("SELECT h.fecha, h.hora, h.servicio_id, s.nombre AS servicio
                          FROM horarios h
                          JOIN servicios s ON s.id = h.servicio_id
                          WHERE h.id = ?");
    $sql->execute([$nuevo_id]);
    $nuevo = $sql->fetch(PDO::FETCH_ASSOC);

    if (!$nuevo || $nuevo["servicio_id"] != $cita["servicio_id"]) {
        rechazar($pdo, "Ese horario no es válido para este servicio");
    }

    if (strtotime($nuevo["fecha"] . " " . $nuevo["hora"]) <= time()) {
        rechazar($pdo, "Ese horario ya pasó");
    }

    // Se ocupa el nuevo horario solo si sigue libre (evita la doble reserva)
    $sql = $pdo->prepare("UPDATE horarios SET estado = 'ocupado' WHERE id = ? AND estado = 'libre'");
    $sql->execute([$nuevo_id]);
    if ($sql->rowCount() == 0) {
        rechazar($pdo, "Ese horario ya fue tomado por otra persona. Elige otro");
    }

    // El horario anterior vuelve a estar libre
    $sql = $pdo->prepare("UPDATE horarios SET estado = 'libre' WHERE id = ?");
    $sql->execute([$cita["horario_id"]]);

    // La cita pasa al nuevo horario
    $sql = $pdo->prepare("UPDATE citas SET horario_id = ? WHERE id = ?");
    $sql->execute([$nuevo_id, $cita["id"]]);

    // Se guarda el registro del cambio
    $sql = $pdo->prepare("INSERT INTO cambios_cita (cita_id, horario_anterior_id, horario_nuevo_id) VALUES (?, ?, ?)");
    $sql->execute([$cita["id"], $cita["horario_id"], $nuevo_id]);

    $pdo->commit();

    echo json_encode([
        "ok" => true,
        "folio" => $folio,
        "servicio" => $nuevo["servicio"],
        "fecha" => $nuevo["fecha"],
        "hora" => substr($nuevo["hora"], 0, 5)
    ]);
} catch (PDOException $e) {
    rechazar($pdo, "No se pudo cambiar la cita, intenta de nuevo");
}