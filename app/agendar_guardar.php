<?php
header("Content-Type: application/json");
require "conexion.php";
date_default_timezone_set("America/Mexico_City");

$datos = json_decode(file_get_contents("php://input"), true);
$horario_id = $datos["horario_id"] ?? 0;
$nombre = trim($datos["nombre"] ?? "");
$contacto = trim($datos["contacto"] ?? "");

// Validación de los campos
if (!is_numeric($horario_id) || $horario_id <= 0 || $nombre === "" || $contacto === "") {
    echo json_encode(["ok" => false, "mensaje" => "Elige un horario y llena todos los campos"]);
    exit;
}

if (mb_strlen($nombre) > 100 || mb_strlen($contacto) > 100) {
    echo json_encode(["ok" => false, "mensaje" => "Alguno de los textos es muy largo"]);
    exit;
}


$esCorreo = filter_var($contacto, FILTER_VALIDATE_EMAIL);
$esTelefono = preg_match('/^[0-9 +()-]{8,15}$/', $contacto);

if (!$esCorreo && !$esTelefono) {
    echo json_encode(["ok" => false, "mensaje" => "Escribe un correo o un teléfono válido"]);
    exit;
}


$sql = $pdo->prepare("SELECT h.fecha, h.hora, s.nombre AS servicio, s.disponible
                      FROM horarios h
                      JOIN servicios s ON s.id = h.servicio_id
                      WHERE h.id = ?");
$sql->execute([$horario_id]);
$h = $sql->fetch(PDO::FETCH_ASSOC);

if (!$h) {
    echo json_encode(["ok" => false, "mensaje" => "El horario no existe"]);
    exit;
}

if ($h["disponible"] != 1) {
    echo json_encode(["ok" => false, "recargar" => true, "mensaje" => "Este servicio ya no está disponible"]);
    exit;
}

if (strtotime($h["fecha"] . " " . $h["hora"]) <= time()) {
    echo json_encode(["ok" => false, "recargar" => true, "mensaje" => "Ese horario ya pasó"]);
    exit;
}

try {
    $pdo->beginTransaction();

    
    $sql = $pdo->prepare("UPDATE horarios SET estado = 'ocupado' WHERE id = ? AND estado = 'libre'");
    $sql->execute([$horario_id]);

    if ($sql->rowCount() == 0) {
        $pdo->rollBack();
        echo json_encode(["ok" => false, "recargar" => true, "mensaje" => "Ese horario ya fue tomado por otra persona. Elige otro"]);
        exit;
    }

    // Folio aleatorio, por ejemplo MED-A3F9C1
    $folio = "MED-" . strtoupper(substr(bin2hex(random_bytes(4)), 0, 6));

    $sql = $pdo->prepare("INSERT INTO citas (folio, horario_id, nombre, contacto) VALUES (?, ?, ?, ?)");
    $sql->execute([$folio, $horario_id, $nombre, $contacto]);

    $pdo->commit();

    echo json_encode([
        "ok" => true,
        "folio" => $folio,
        "servicio" => $h["servicio"],
        "fecha" => $h["fecha"],
        "hora" => substr($h["hora"], 0, 5)
    ]);
} catch (PDOException $e) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }
    echo json_encode(["ok" => false, "mensaje" => "No se pudo agendar la cita, intenta de nuevo"]);
}