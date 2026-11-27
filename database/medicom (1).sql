-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: localhost
-- Tiempo de generación: 25-11-2026 a las 06:04:16
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `medicom`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `administradores`
--

CREATE TABLE `administradores` (
  `id` int(11) NOT NULL,
  `usuario` varchar(50) NOT NULL,
  `clave` varchar(255) NOT NULL,
  `nombre` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `administradores`
--

INSERT INTO `administradores` (`id`, `usuario`, `clave`, `nombre`) VALUES
(1, 'admin', '$2y$10$g2Esr5retXxUjimjKQE2Buysrmibm29s4eQmO77wdnrWuRjbmzToy', 'Gabriela Torres');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `cambios_cita`
--

CREATE TABLE `cambios_cita` (
  `id` int(11) NOT NULL,
  `cita_id` int(11) NOT NULL,
  `horario_anterior_id` int(11) NOT NULL,
  `horario_nuevo_id` int(11) NOT NULL,
  `fecha_cambio` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `cambios_cita`
--

INSERT INTO `cambios_cita` (`id`, `cita_id`, `horario_anterior_id`, `horario_nuevo_id`, `fecha_cambio`) VALUES
(1, 1, 1, 11, '2026-11-23 21:03:53'),
(2, 10, 20, 19, '2026-11-24 16:31:43');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `citas`
--

CREATE TABLE `citas` (
  `id` int(11) NOT NULL,
  `folio` varchar(12) NOT NULL,
  `horario_id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `contacto` varchar(100) NOT NULL,
  `estado` varchar(15) NOT NULL DEFAULT 'confirmada',
  `creada` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `citas`
--

INSERT INTO `citas` (`id`, `folio`, `horario_id`, `nombre`, `contacto`, `estado`, `creada`) VALUES
(1, 'MED-0001', 11, 'Paciente Prueba Uno', 'prueba1@correo.com', 'cancelada', '2026-11-19 09:38:22'),
(2, 'MED-0002', 2, 'Paciente Prueba Dos', '5512345678', 'confirmada', '2026-11-19 09:38:22'),
(3, 'MED-D7CE61', 9, 'Daniel Acosta', 'alejandroacosta455@gmail.com', 'atendida', '2026-11-19 22:06:37'),
(4, 'MED-C03C62', 10, 'Sebastian Llapur', 'MarcusF0867@gmail.com', 'cancelada', '2026-11-19 22:14:09'),
(5, 'MED-E1B78B', 10, 'leo carrillo', 'leo345@gmail.com', 'atendida', '2026-11-23 14:32:52'),
(6, 'MED-F3B2CA', 15, 'Ana Ruiz Pérez', 'Ana.RP890@gamil.com', 'confirmada', '2026-11-23 22:01:10'),
(7, 'MED-C72ACC', 17, 'Luis Mora Saldivar', 'LuisMs340@outlook.com', 'confirmada', '2026-11-23 22:02:34'),
(8, 'MED-47167E', 21, 'Sofía Vega', '55235689090', 'confirmada', '2026-11-23 22:03:54'),
(9, 'MED-9AC31A', 18, 'Samuel Jackson', '5567892345', 'atendida', '2026-11-23 22:05:06'),
(10, 'MED-FEE8F4', 19, 'William', '5567895678', 'confirmada', '2026-11-23 23:25:22'),
(11, 'MED-7A14C6', 25, 'Leo Carrillo', '5534890076', 'atendida', '2026-11-24 16:25:35'),
(12, 'MED-8D9984', 30, 'angel', '5567895543', 'confirmada', '2026-11-24 22:43:27');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `consultas_contacto`
--

CREATE TABLE `consultas_contacto` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `contacto` varchar(100) NOT NULL,
  `mensaje` varchar(500) NOT NULL,
  `fecha` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `consultas_contacto`
--

INSERT INTO `consultas_contacto` (`id`, `nombre`, `contacto`, `mensaje`, `fecha`) VALUES
(1, 'Leonardo Carrillo', 'leo277AC@gmail.com', 'Se puede cambiar la fecha de mi cita?', '2026-11-19 19:24:48'),
(2, 'daniel acosta', 'acota2001@gmail.com', 'contara con citas para el mes de enero?', '2026-11-23 14:35:04');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `horarios`
--

CREATE TABLE `horarios` (
  `id` int(11) NOT NULL,
  `servicio_id` int(11) NOT NULL,
  `fecha` date NOT NULL,
  `hora` time NOT NULL,
  `estado` varchar(10) NOT NULL DEFAULT 'libre'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `horarios`
--

INSERT INTO `horarios` (`id`, `servicio_id`, `fecha`, `hora`, `estado`) VALUES
(1, 1, '2026-12-01', '09:00:00', 'libre'),
(2, 1, '2026-12-01', '10:00:00', 'ocupado'),
(3, 2, '2026-12-02', '11:00:00', 'libre'),
(8, 6, '2026-11-21', '12:15:00', 'libre'),
(9, 1, '2026-12-03', '09:00:00', 'ocupado'),
(10, 1, '2026-12-03', '10:00:00', 'ocupado'),
(11, 1, '2026-12-04', '09:00:00', 'libre'),
(12, 2, '2026-12-04', '11:00:00', 'libre'),
(13, 2, '2026-12-04', '12:00:00', 'libre'),
(14, 1, '2026-11-02', '23:45:00', 'libre'),
(15, 7, '2026-12-10', '09:00:00', 'ocupado'),
(17, 7, '2026-12-10', '10:00:00', 'ocupado'),
(18, 7, '2026-12-11', '09:00:00', 'ocupado'),
(19, 8, '2026-12-10', '11:00:00', 'ocupado'),
(20, 8, '2026-12-11', '12:00:00', 'libre'),
(21, 9, '2026-12-10', '16:00:00', 'ocupado'),
(22, 1, '2026-12-01', '21:30:00', 'libre'),
(25, 1, '2026-12-01', '10:30:00', 'ocupado'),
(26, 1, '2026-12-01', '11:00:00', 'libre'),
(27, 1, '2026-12-01', '12:00:00', 'libre'),
(28, 2, '2026-12-02', '10:00:00', 'libre'),
(29, 2, '2026-12-02', '12:00:00', 'libre'),
(30, 12, '2026-12-10', '15:00:00', 'ocupado'),
(31, 8, '2026-12-09', '09:00:00', 'libre'),
(32, 8, '2026-12-15', '12:00:00', 'libre'),
(33, 6, '2026-11-28', '09:00:00', 'libre'),
(34, 8, '2026-11-30', '15:15:00', 'libre'),
(35, 7, '2026-11-30', '13:25:00', 'libre'),
(36, 11, '2026-11-30', '12:00:00', 'libre'),
(37, 10, '2026-12-10', '23:51:00', 'libre'),
(38, 10, '2027-01-14', '15:00:00', 'libre'),
(39, 1, '2026-12-09', '15:15:00', 'libre'),
(40, 13, '2026-11-28', '16:10:00', 'libre'),
(41, 7, '2026-11-27', '08:00:00', 'libre'),
(42, 7, '2026-11-27', '10:00:00', 'libre'),
(43, 1, '2026-11-26', '09:00:00', 'libre'),
(44, 1, '2026-11-25', '00:00:00', 'libre'),
(45, 10, '2026-11-25', '08:00:00', 'libre'),
(46, 10, '2026-11-25', '15:10:00', 'libre'),
(47, 10, '2026-11-25', '15:30:00', 'libre'),
(48, 10, '2026-11-25', '17:00:00', 'libre'),
(49, 11, '2026-11-27', '10:00:00', 'libre'),
(50, 6, '2026-11-25', '15:00:00', 'libre');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `servicios`
--

CREATE TABLE `servicios` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `especialidad` varchar(60) NOT NULL,
  `descripcion` varchar(255) DEFAULT NULL,
  `precio` decimal(8,2) NOT NULL,
  `disponible` tinyint(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `servicios`
--

INSERT INTO `servicios` (`id`, `nombre`, `especialidad`, `descripcion`, `precio`, `disponible`) VALUES
(1, 'Consulta de cardiología', 'Cardiología', 'Revisión general del corazón', 800.00, 1),
(2, 'Consulta pediátrica', 'Pediatría', 'Atención para niños', 500.00, 1),
(6, 'Consulta de Nutricion', 'Nutrición', 'Atención a clientes para mejorar su hábitos alimenticios', 700.00, 1),
(7, 'Consulta de neurología', 'Neurología', 'Valoración del sistema nervioso', 948.00, 1),
(8, 'Consulta de traumatología', 'Traumatología y Ortopedia', 'Valoración de huesos y articulaciones', 850.00, 1),
(9, 'Consulta de psiquiatría', 'Psiquiatría', 'Primera consulta de valoración', 950.00, 1),
(10, 'Valoración Maxilofacial', 'Cirugía Maxilofacial', 'Revisión de boca, mandíbula y cara', 1000.00, 1),
(11, 'Valoración plástica', 'Cirugía Plástica', 'Primera consulta de valoración', 950.00, 1),
(12, 'consulta psiquiatrica', 'Psiquiatría', 'consulta de valoración', 500.00, 1),
(13, 'Valoración neurológicos', 'Neurología', 'Consulta para estudios neurológicos', 600.00, 1);

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `administradores`
--
ALTER TABLE `administradores`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `usuario` (`usuario`);

--
-- Indices de la tabla `cambios_cita`
--
ALTER TABLE `cambios_cita`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `cita_id` (`cita_id`),
  ADD KEY `horario_anterior_id` (`horario_anterior_id`),
  ADD KEY `horario_nuevo_id` (`horario_nuevo_id`);

--
-- Indices de la tabla `citas`
--
ALTER TABLE `citas`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `folio` (`folio`),
  ADD KEY `horario_id` (`horario_id`);

--
-- Indices de la tabla `consultas_contacto`
--
ALTER TABLE `consultas_contacto`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `horarios`
--
ALTER TABLE `horarios`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `servicio_id` (`servicio_id`,`fecha`,`hora`);

--
-- Indices de la tabla `servicios`
--
ALTER TABLE `servicios`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `administradores`
--
ALTER TABLE `administradores`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT de la tabla `cambios_cita`
--
ALTER TABLE `cambios_cita`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT de la tabla `citas`
--
ALTER TABLE `citas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT de la tabla `consultas_contacto`
--
ALTER TABLE `consultas_contacto`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT de la tabla `horarios`
--
ALTER TABLE `horarios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=51;

--
-- AUTO_INCREMENT de la tabla `servicios`
--
ALTER TABLE `servicios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `cambios_cita`
--
ALTER TABLE `cambios_cita`
  ADD CONSTRAINT `cambios_cita_ibfk_1` FOREIGN KEY (`cita_id`) REFERENCES `citas` (`id`),
  ADD CONSTRAINT `cambios_cita_ibfk_2` FOREIGN KEY (`horario_anterior_id`) REFERENCES `horarios` (`id`),
  ADD CONSTRAINT `cambios_cita_ibfk_3` FOREIGN KEY (`horario_nuevo_id`) REFERENCES `horarios` (`id`);

--
-- Filtros para la tabla `citas`
--
ALTER TABLE `citas`
  ADD CONSTRAINT `citas_ibfk_1` FOREIGN KEY (`horario_id`) REFERENCES `horarios` (`id`);

--
-- Filtros para la tabla `horarios`
--
ALTER TABLE `horarios`
  ADD CONSTRAINT `horarios_ibfk_1` FOREIGN KEY (`servicio_id`) REFERENCES `servicios` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
