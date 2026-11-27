
angular.module('medicomApp', [])
    .controller('MainController', ['$scope', 'BlogService', function ($scope, BlogService) {
        $scope.isServicesOpen = false;
        $scope.isSubSpecialtiesOpen = false;

        var esPaginaPrincipal = !/(blog|nosotros)\.html/i.test(window.location.pathname);

                function rutaEspecialidad(nombre) {
            return 'especialidad.html?nombre=' + encodeURIComponent(nombre);
        }

       
        $scope.serviciosList = [
            { name: 'Urgencias', route: 'index.html#servicios' },
            { name: 'Imagenología', route: 'index.html#servicios' },
            { name: 'Laboratorio', route: 'index.html#servicios' },
            { name: 'Medicina general', route: 'index.html#servicios' }
        ];

        
        $scope.especialidadesList = [
            { name: 'Neurología', route: rutaEspecialidad('Neurología') },
            { name: 'Traumatología y Ortopedia', route: rutaEspecialidad('Traumatología y Ortopedia') },
            { name: 'Cardiología', route: rutaEspecialidad('Cardiología') },
            { name: 'Pediatría', route: rutaEspecialidad('Pediatría') },
            { name: 'Nutrición', route: rutaEspecialidad('Nutrición') },
            { name: 'Cirugía Maxilofacial', route: rutaEspecialidad('Cirugía Maxilofacial') },
            { name: 'Cirugía Plástica', route: rutaEspecialidad('Cirugía Plástica') },
            { name: 'Psiquiatría', route: rutaEspecialidad('Psiquiatría') }
        ];

        $scope.toggleDropdown = function (status) {
            $scope.isServicesOpen = Boolean(status);
            if (!status) {
                $scope.isSubSpecialtiesOpen = false;
            }
        };

        $scope.toggleSubSpecialties = function (status) {
            $scope.isSubSpecialtiesOpen = Boolean(status);
        };

        
        $scope.formularioCita = {
            servicioEspecialidad: ''
        };

        $scope.seleccionarServicioEspecialidad = function (nombre) {
            if (!nombre) {
                return;
            }
            $scope.formularioCita.servicioEspecialidad = nombre;
            $scope.isServicesOpen = false;
            $scope.isSubSpecialtiesOpen = false;

            var seccion = document.getElementById('seccion-agendar');
            if (seccion) {
                seccion.scrollIntoView({ behavior: 'smooth' });
            }
        };

        
        var params = new URLSearchParams(window.location.search);
        var itemParam = params.get('item');
        if (itemParam) {
            $scope.formularioCita.servicioEspecialidad = itemParam;
        }

        
        $scope.articulosBlog = esPaginaPrincipal
            ? BlogService.obtenerAleatorios(4)
            : BlogService.obtenerArticulos();
    }]);