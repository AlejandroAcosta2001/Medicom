<?php
header("Content-Type: application/json");
require "conexion.php";
$sql = $pdo->query("SELECT * FROM servicios ORDER BY especialidad, nombre");
echo json_encode($sql->fetchAll(PDO::FETCH_ASSOC));