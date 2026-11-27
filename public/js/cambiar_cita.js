var app = angular.module("ejemplosApp", []);

app.controller("mainCtrl", function ($scope, $http, $window) {
  $scope.datos = { folio: "", contacto: "" };
  $scope.cita = null;
  $scope.horarios = [];
  $scope.fechas = [];
  $scope.fecha = null;
  $scope.horaElegida = null;
  $scope.mensaje = "";
  $scope.confirmacion = null;

    $scope.limpiar = function () {
    $scope.datos = { folio: "", contacto: "" };
    $scope.cita = null;
    $scope.horarios = [];
    $scope.fechas = [];
    $scope.fecha = null;
    $scope.horaElegida = null;
    $scope.mensaje = "";
  };

  $scope.consultar = function () {
    $scope.cita = null;
    $scope.horarios = [];
    $scope.fechas = [];
    $scope.fecha = null;
    $scope.horaElegida = null;

    
    if (!$scope.datos.folio || !$scope.datos.contacto) {
      $scope.mensaje = "Escribe tu folio y tu correo o teléfono";
      return;
    }

    $http.post("../app/cita_consultar.php", $scope.datos).then(function (r) {
      if (r.data.ok) {
        $scope.mensaje = "";
        $scope.cita = r.data.cita;
        if ($scope.cita.puede_cambiar) {
          $scope.cargarHorarios();
        }
      } else {
        $scope.mensaje = r.data.mensaje;
      }
    }, function () {
      $scope.mensaje = "Error de conexión con el servidor";
    });
  };

  $scope.cargarHorarios = function () {
    $scope.horarios = [];
    $scope.fechas = [];
    $scope.fecha = null;
    $scope.horaElegida = null;

    $http.get("../app/horarios_listar.php?servicio_id=" + $scope.cita.servicio_id + "&libres=1").then(function (r) {
      $scope.horarios = r.data;
      r.data.forEach(function (h) {
        if ($scope.fechas.indexOf(h.fecha) === -1) {
          $scope.fechas.push(h.fecha);
        }
      });
    });
  };

  $scope.elegir = function (h) {
    $scope.horaElegida = h;
    $scope.mensaje = "";
  };

  $scope.cambiar = function () {
    if (!$scope.horaElegida) {
      $scope.mensaje = "Elige un nuevo horario";
      return;
    }
    if (!$window.confirm("Solo puedes cambiar tu cita una vez. ¿Confirmas el cambio?")) {
      return;
    }

    var envio = {
      folio: $scope.datos.folio,
      contacto: $scope.datos.contacto,
      horario_nuevo_id: $scope.horaElegida.id
    };

    $http.post("../app/cita_cambiar.php", envio).then(function (r) {
      if (r.data.ok) {
        $scope.mensaje = "";
        $scope.confirmacion = r.data;
      } else {
        $scope.mensaje = r.data.mensaje;
        // Si el horario se ocupó o la cita cambió, se actualiza todo
        $scope.consultar();
        $scope.mensaje = r.data.mensaje;
      }
    }, function () {
      $scope.mensaje = "Error de conexión con el servidor";
    });
  };
});