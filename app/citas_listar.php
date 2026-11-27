<?php
header("Content-Type: application/json");
require "proteger.php";
require "conexion.php";

$sql = $pdo->query("SELECT c.id, c.folio, c.nombre, c.contacto, c.estado,
                           s.nombre AS servicio, h.fecha, h.hora
                    FROM citas c
                    JOIN horarios h ON h.id = c.horario_id
                    JOIN servicios s ON s.id = h.servicio_id
                    ORDER BY h.fecha, h.hora");
echo json_encode($sql->fetchAll(PDO::FETCH_ASSOC));