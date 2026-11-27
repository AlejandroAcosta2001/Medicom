var app = angular.module("ejemplosApp", []);

app.controller("mainCtrl", function ($scope, $http) {
  $scope.datos = { nombre: "", contacto: "", mensaje: "" };
  $scope.mensaje = "";
  $scope.exito = false;

  $scope.enviar = function () {
    var d = $scope.datos;

    if (!d.nombre || !d.contacto || !d.mensaje) {
      $scope.exito = false;
      $scope.mensaje = "Llena todos los campos";
      return;
    }

    $http.post("../app/contacto_guardar.php", d).then(function (r) {
      $scope.exito = r.data.ok;
      $scope.mensaje = r.data.mensaje;
      if (r.data.ok) {
        $scope.datos = { nombre: "", contacto: "", mensaje: "" };
      }
    }, function () {
      $scope.exito = false;
      $scope.mensaje = "Error de conexión con el servidor";
    });
  };
});