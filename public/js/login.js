var app = angular.module("ejemplosApp", []);

app.controller("mainCtrl", function ($scope, $http, $window) {
  $scope.usuario = "";
  $scope.clave = "";
  $scope.mensaje = "";
    
  $http.get("../app/sesion.php").then(function (r) {
    if (r.data.ok) {
      $window.location.href = "admin.html";
    }
  });

  $scope.entrar = function () {
    if ($scope.usuario == "" || $scope.clave == "") {
      $scope.mensaje = "Llena todos los campos";
      return;
    }

    var datos = { usuario: $scope.usuario, clave: $scope.clave };

    $http.post("../app/login.php", datos).then(function (respuesta) {
      if (respuesta.data.ok) {
        $window.location.href = "admin.html";
      } else {
        $scope.mensaje = respuesta.data.mensaje;
      }
    }, function () {
      $scope.mensaje = "Error de conexión con el servidor";
    });
  };
});