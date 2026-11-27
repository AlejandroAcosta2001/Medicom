var app = angular.module("ejemplosApp", []);

app.controller("mainCtrl", function ($scope, $http, $window) {
  $scope.especialidades = ESPECIALIDADES.map(function (e) { return e.nombre; });
  $scope.especialidad = "";
  $scope.servicios = [];
  $scope.servicioId = null;
  $scope.horarios = [];
  $scope.fechas = [];
  $scope.fecha = null;
  $scope.horaElegida = null;
  $scope.datos = { nombre: "", contacto: "" };
  $scope.mensaje = "";
  $scope.confirmacion = null;

  // Si viene una especialidad en la dirección (desde su página de detalle)
  var elegida = new URLSearchParams($window.location.search).get("especialidad");
  if (elegida && $scope.especialidades.indexOf(elegida) !== -1) {
    $scope.especialidad = elegida;
  }

  // Solo se ofrecen los servicios disponibles
  $http.get("../app/servicios_listar.php").then(function (r) {
    $scope.servicios = r.data.filter(function (s) {
      return s.disponible == 1;
    }).map(function (s) {
      s.id = parseInt(s.id);
      return s;
    });
  });

  $scope.delEspecialidad = function (s) {
    return !$scope.especialidad || s.especialidad === $scope.especialidad;
  };

  $scope.cambiaEspecialidad = function () {
    $scope.servicioId = null;
    $scope.limpiarHorarios();
  };

  $scope.limpiarHorarios = function () {
    $scope.horarios = [];
    $scope.fechas = [];
    $scope.fecha = null;
    $scope.horaElegida = null;
  };

  
  $scope.cargarHorarios = function () {
    $scope.limpiarHorarios();
    if (!$scope.servicioId) {
      return;
    }
    $http.get("../app/horarios_listar.php?servicio_id=" + $scope.servicioId + "&libres=1").then(function (r) {
      $scope.horarios = r.data;
      r.data.forEach(function (h) {
        if ($scope.fechas.indexOf(h.fecha) === -1) {
          $scope.fechas.push(h.fecha);
        }
      });
    });
  };

  $scope.elegirFecha = function () {
    $scope.horaElegida = null;
  };

  $scope.elegir = function (h) {
    $scope.horaElegida = h;
    $scope.mensaje = "";
  };

  $scope.confirmar = function () {
    var d = $scope.datos;

    // Validación en pantalla
    if (!$scope.horaElegida) {
      $scope.mensaje = "Elige un servicio, una fecha y un horario";
      return;
    }
    if (!d.nombre || !d.contacto) {
      $scope.mensaje = "Escribe tu nombre y tu correo o teléfono";
      return;
    }

    var envio = {
      horario_id: $scope.horaElegida.id,
      nombre: d.nombre,
      contacto: d.contacto
    };

    $http.post("../app/agendar_guardar.php", envio).then(function (r) {
      if (r.data.ok) {
        $scope.mensaje = "";
        $scope.confirmacion = r.data;
      } else {
        $scope.mensaje = r.data.mensaje;
        // Si el horario ya no sirve, se actualiza la lista
        if (r.data.recargar) {
          $scope.cargarHorarios();
        }
      }
    }, function () {
      $scope.mensaje = "Error de conexión con el servidor";
    });
  };

  $scope.nueva = function () {
    $scope.confirmacion = null;
    $scope.datos = { nombre: "", contacto: "" };
    $scope.mensaje = "";
    $scope.cargarHorarios();
  };
});