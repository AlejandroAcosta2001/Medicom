var app = angular.module("ejemplosApp", []);

app.controller("mainCtrl", function ($scope, $http, $window) {
  $scope.servicios = [];
  $scope.buscar = "";
  $scope.especialidad = "";
  $scope.disponibilidad = "";
  $scope.error = "";
  $scope.especialidades = [
    "Neurología", 
    "Traumatología y Ortopedia", 
    "Cardiología", 
    "Pediatría",
    "Nutrición",
    "Cirugía Maxilofacial", 
    "Cirugía Plástica", 
    "Psiquiatría"
  ];
  var parametros = new URLSearchParams($window.location.search);
  var elegida = parametros.get("especialidad");
  if (elegida && $scope.especialidades.indexOf(elegida) !== -1) {
    $scope.especialidad = elegida;
  }


  $http.get("../app/servicios_listar.php").then(function (r) {
    $scope.servicios = r.data.map(function (s) {
      s.id = parseInt(s.id);
      s.precio = parseFloat(s.precio);
      s.disponible = s.disponible == 1;
      return s;
    });
  }, function () {
    $scope.error = "No se pudo cargar el catálogo";
  });

  // Decide si un servicio se muestra según los filtros
  $scope.filtrar = function (s) {
    var texto = $scope.buscar.toLowerCase();

    if (texto !== "" &&
        s.nombre.toLowerCase().indexOf(texto) === -1 &&
        s.especialidad.toLowerCase().indexOf(texto) === -1) {
      return false;
    }
    if ($scope.especialidad && s.especialidad !== $scope.especialidad) {
      return false;
    }
    if ($scope.disponibilidad === "si" && !s.disponible) {
      return false;
    }
    if ($scope.disponibilidad === "no" && s.disponible) {
      return false;
    }
    return true;
  };

  $scope.limpiar = function () {
    $scope.buscar = "";
    $scope.especialidad = "";
    $scope.disponibilidad = "";
  };
});