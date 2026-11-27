var app = angular.module("ejemplosApp", []);

app.controller("mainCtrl", function ($scope, $http, $window, $filter) {
  $scope.nombreAdmin = "";
  $scope.mensaje = "";
  $scope.servicios = [];
  $scope.servicio = {};
  $scope.horarios = [];
  $scope.citas = [];
  $scope.cambios = [];
  $scope.consultas = [];
  $scope.horario = { estado: "libre" };
  $scope.especialidades = [
    "Neurología", "Traumatología y Ortopedia", "Cardiología", "Pediatría",
    "Nutrición", "Cirugía Maxilofacial", "Cirugía Plástica", "Psiquiatría"
  ];

 
  $http.get("../app/sesion.php").then(function (r) {
    if (r.data.ok) {
      $scope.nombreAdmin = r.data.nombre;
      $scope.cargar();
      $scope.cargarHorarios();
      $scope.cargarCitas();
      $scope.cargarCambios();
      $scope.cargarConsultas();
    } else {
      $window.location.href = "login.html";
    }
  });

  $scope.cargar = function () {
    $http.get("../app/servicios_listar.php").then(function (r) {
      $scope.servicios = r.data.map(function (s) {
        s.id = parseInt(s.id);
        s.precio = parseFloat(s.precio);
        s.disponible = s.disponible == 1;
        return s;
      });
    });
  };

  $scope.nuevo = function () {
    $scope.servicio = {};
  };

  $scope.editar = function (s) {
    $scope.servicio = angular.copy(s);
  };

  $scope.guardar = function () {
    var s = $scope.servicio;
    if (!s.nombre || !s.especialidad || s.precio === undefined || s.precio < 0) {
      $scope.mensaje = "Llena nombre, especialidad y un precio válido";
      return;
    }
    $http.post("../app/servicio_guardar.php", s).then(function (r) {
      $scope.mensaje = r.data.mensaje;
      if (r.data.ok) {
        $scope.nuevo();
        $scope.cargar();
      }
    }, function () {
      $scope.mensaje = "No autorizado o error de conexión";
    });
  };
  $scope.eliminar = function (s) {
    if (!$window.confirm("¿Seguro que quieres eliminar " + s.nombre + "?")) {
      return;
    }
    $http.post("../app/servicio_eliminar.php", { id: s.id }).then(function (r) {
      $scope.mensaje = r.data.mensaje;
      if (r.data.ok) {
        $scope.nuevo();
        $scope.cargar();
      }
    }, function () {
      $scope.mensaje = "No autorizado o error de conexión";
    });
  };
    $scope.cargarHorarios = function () {
    $http.get("../app/horarios_listar.php").then(function (r) {
      $scope.horarios = r.data;
    });
  };

  $scope.nuevoHorario = function () {
    $scope.horario = { estado: "libre" };
  };

  $scope.editarHorario = function (h) {
    $scope.horario = {
      id: h.id,
      servicio_id: parseInt(h.servicio_id),
      fecha: new Date(h.fecha + "T00:00:00"),
      hora: new Date("1970-01-01T" + h.hora),
      estado: h.estado
    };
  };

  $scope.guardarHorario = function () {
    var h = $scope.horario;
    if (!h.servicio_id || !h.fecha || !h.hora) {
      $scope.mensaje = "Elige servicio, fecha y hora";
      return;
    }
    var datos = {
      id: h.id,
      servicio_id: h.servicio_id,
      fecha: $filter("date")(h.fecha, "yyyy-MM-dd"),
      hora: $filter("date")(h.hora, "HH:mm"),
      estado: h.estado
    };
    $http.post("../app/horario_guardar.php", datos).then(function (r) {
      $scope.mensaje = r.data.mensaje;
      if (r.data.ok) {
        $scope.nuevoHorario();
        $scope.cargarHorarios();
      }
    }, function () {
      $scope.mensaje = "No autorizado o error de conexión";
    });
  };

  $scope.eliminarHorario = function (h) {
    if (!$window.confirm("¿Seguro que quieres eliminar este horario?")) {
      return;
    }
    $http.post("../app/horario_eliminar.php", { id: h.id }).then(function (r) {
      $scope.mensaje = r.data.mensaje;
      if (r.data.ok) {
        $scope.cargarHorarios();
      }
    }, function () {
      $scope.mensaje = "No autorizado o error de conexión";
    });

  };
  $scope.cambiarEstado = function (c, estado) {
    if (!$window.confirm("¿Marcar la cita " + c.folio + " como " + estado + "?")) {
      return;
    }
    $http.post("../app/cita_estado.php", { id: c.id, estado: estado }).then(function (r) {
      $scope.mensaje = r.data.mensaje;
      if (r.data.ok) {
        $scope.cargarCitas();
        $scope.cargarHorarios();
      }
    }, function () {
      $scope.mensaje = "No autorizado o error de conexión";
    });
  };
    $scope.cargarCitas = function () {
    $http.get("../app/citas_listar.php").then(function (r) {
      $scope.citas = r.data;
    });
  };
    $scope.cargarConsultas = function () {
    $http.get("../app/contactos_listar.php").then(function (r) {
      $scope.consultas = r.data;
    });
  };
    $scope.cargarCambios = function () {
    $http.get("../app/cambios_listar.php").then(function (r) {
      $scope.cambios = r.data;
    });
  };
  $scope.salir = function () {
    $http.get("../app/logout.php").then(function () {
      $window.location.href = "login.html";
    });
  };
});