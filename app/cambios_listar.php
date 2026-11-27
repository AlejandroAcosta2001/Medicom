<?php
header("Content-Type: application/json");
require "proteger.php";
require "conexion.php";

$sql = $pdo->query("SELECT cc.id, cc.fecha_cambio, c.folio, c.nombre, s.nombre AS servicio,
                           ha.fecha AS fecha_anterior, ha.hora AS hora_anterior,
                           hn.fecha AS fecha_nueva, hn.hora AS hora_nueva
                    FROM cambios_cita cc
                    JOIN citas c ON c.id = cc.cita_id
                    JOIN horarios ha ON ha.id = cc.horario_anterior_id
                    JOIN horarios hn ON hn.id = cc.horario_nuevo_id
                    JOIN servicios s ON s.id = hn.servicio_id
                    ORDER BY cc.fecha_cambio DESC");
echo json_encode($sql->fetchAll(PDO::FETCH_ASSOC));