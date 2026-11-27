<?php
session_start();
header("Content-Type: application/json");
require "conexion.php";

$datos = json_decode(file_get_contents("php://input"), true);
$usuario = trim($datos["usuario"] ?? "");
$clave = $datos["clave"] ?? "";

if ($usuario === "" || $clave === "") {
    echo json_encode(["ok" => false, "mensaje" => "Llena todos los campos"]);
    exit;
}

$sql = $pdo->prepare("SELECT * FROM administradores WHERE usuario = ?");
$sql->execute([$usuario]);
$admin = $sql->fetch(PDO::FETCH_ASSOC);

if ($admin && password_verify($clave, $admin["clave"])) {
    session_regenerate_id(true);
    $_SESSION["admin_id"] = $admin["id"];
    $_SESSION["admin_nombre"] = $admin["nombre"];
    echo json_encode(["ok" => true, "nombre" => $admin["nombre"]]);
} else {
    echo json_encode(["ok" => false, "mensaje" => "Usuario o contraseña incorrectos"]);
}