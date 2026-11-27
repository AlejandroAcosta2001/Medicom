<?php
header("Content-Type: application/json");
require "conexion.php";

$datos = json_decode(file_get_contents("php://input"), true);
$nombre = trim($datos["nombre"] ?? "");
$contacto = trim($datos["contacto"] ?? "");
$mensaje = trim($datos["mensaje"] ?? "");


if ($nombre === "" || $contacto === "" || $mensaje === "") {
    echo json_encode(["ok" => false, "mensaje" => "Llena todos los campos"]);
    exit;
}

if (mb_strlen($nombre) > 100 || mb_strlen($contacto) > 100 || mb_strlen($mensaje) > 500) {
    echo json_encode(["ok" => false, "mensaje" => "Alguno de los textos es muy largo"]);
    exit;
}


$esCorreo = filter_var($contacto, FILTER_VALIDATE_EMAIL);
$esTelefono = preg_match('/^[0-9 +()-]{8,15}$/', $contacto);

if (!$esCorreo && !$esTelefono) {
    echo json_encode(["ok" => false, "mensaje" => "Escribe un correo o un teléfono válido"]);
    exit;
}

$sql = $pdo->prepare("INSERT INTO consultas_contacto (nombre, contacto, mensaje) VALUES (?, ?, ?)");
$sql->execute([$nombre, $contacto, $mensaje]);

echo json_encode(["ok" => true, "mensaje" => "Mensaje enviado. Te responderemos pronto"]);