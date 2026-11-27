<?php
header("Content-Type: application/json");
require "proteger.php";
require "conexion.php";


$sql = $pdo->query("SELECT id, nombre, contacto, mensaje, fecha FROM consultas_contacto ORDER BY fecha DESC");
echo json_encode($sql->fetchAll(PDO::FETCH_ASSOC));