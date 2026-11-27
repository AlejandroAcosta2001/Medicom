<?php
header("Content-Type: application/json");
require "conexion.php";
date_default_timezone_set("America/Mexico_City");

$datos = json_decode(file_get_contents("php://input"), true);
$folio = strtoupper(trim($datos["folio"] ?? ""));
$contacto = trim($datos["contacto"] ?? "");

if ($folio === "" || $contacto === "") {
    echo json_encode(["ok" => false, "mensaje" => "Escribe tu folio y tu correo o teléfono"]);
    exit;
}

$sql = $pdo->prepare("SELECT c.id, c.folio, c.nombre, c.estado, h.fecha, h.hora, h.servicio_id, s.nombre AS servicio
                      FROM citas c
                      JOIN horarios h ON h.id = c.horario_id
                      JOIN servicios s ON s.id = h.servicio_id
                      WHERE c.folio = ? AND c.contacto = ?");
$sql->execute([$folio, $contacto]);
$cita = $sql->fetch(PDO::FETCH_ASSOC);

// El mismo mensaje si falla el folio o el contacto, para no dar pistas
if (!$cita) {
    echo json_encode(["ok" => false, "mensaje" => "No encontramos una cita con ese folio y ese contacto"]);
    exit;
}

// ¿Se puede cambiar? Se revisan las reglas
$sql = $pdo->prepare("SELECT COUNT(*) FROM cambios_cita WHERE cita_id = ?");
$sql->execute([$cita["id"]]);
$yaCambiada = $sql->fetchColumn() > 0;

$faltan = strtotime($cita["fecha"] . " " . $cita["hora"]) - time();

$puede = true;
$motivo = "";

if ($cita["estado"] !== "confirmada") {
    $puede = false;
    $motivo = "Esta cita está " . $cita["estado"] . " y ya no se puede cambiar.";
} elseif ($yaCambiada) {
    $puede = false;
    $motivo = "Esta cita ya se cambió una vez y no puede cambiarse de nuevo.";
} elseif ($faltan < 24 * 60 * 60) {
    $puede = false;
    $motivo = "Solo se puede cambiar con al menos 24 horas de anticipación.";
}

echo json_encode([
    "ok" => true,
    "cita" => [
        "folio" => $cita["folio"],
        "nombre" => $cita["nombre"],
        "estado" => $cita["estado"],
        "servicio" => $cita["servicio"],
        "servicio_id" => (int)$cita["servicio_id"],
        "fecha" => $cita["fecha"],
        "hora" => substr($cita["hora"], 0, 5),
        "puede_cambiar" => $puede,
        "motivo" => $motivo
    ]
]);