var app = angular.module("ejemplosApp", []);

app.controller("mainCtrl", function ($scope, $http, $window) {
  $scope.esp = null;
  $scope.servicios = [];

  // Qué especialidad se pidió en la dirección
  var nombre = new URLSearchParams($window.location.search).get("nombre");

  ESPECIALIDADES.forEach(function (e) {
    if (e.nombre === nombre) {
      $scope.esp = e;
    }
  });

  // Los servicios salen de la base de datos
  $http.get("../app/servicios_listar.php").then(function (r) {
    $scope.servicios = r.data.filter(function (s) {
      return s.especialidad === nombre;
    }).map(function (s) {
      s.precio = parseFloat(s.precio);
      s.disponible = s.disponible == 1;
      return s;
    });
  });
});