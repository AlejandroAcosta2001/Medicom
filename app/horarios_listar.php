<?php
header("Content-Type: application/json");
require "conexion.php";
date_default_timezone_set("America/Mexico_City");

$servicio_id = $_GET["servicio_id"] ?? "";
$solo_libres = $_GET["libres"] ?? "";

$consulta = "SELECT h.id, h.servicio_id, s.nombre AS servicio, h.fecha, h.hora, h.estado
             FROM horarios h
             JOIN servicios s ON s.id = h.servicio_id
             WHERE 1=1";
$parametros = [];

if ($servicio_id !== "") {
    $consulta .= " AND h.servicio_id = ?";
    $parametros[] = $servicio_id;
}
if ($solo_libres == "1") {
    $consulta .= " AND h.estado = 'libre' AND CONCAT(h.fecha, ' ', h.hora) > ?";
    $parametros[] = date("Y-m-d H:i:s");
}
$consulta .= " ORDER BY s.especialidad, s.nombre, h.fecha, h.hora";
$sql = $pdo->prepare($consulta);
$sql->execute($parametros);
echo json_encode($sql->fetchAll(PDO::FETCH_ASSOC));