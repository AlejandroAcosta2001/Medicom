var app = angular.module("ejemplosApp", []);

app.controller("mainCtrl", function ($scope) {
  $scope.especialidades = ESPECIALIDADES;[
    { nombre: "Neurología", 
        imagen: "neurologia.jpg",
        descripcion: "Atención de los trastornos del cerebro, la médula espinal y los nervios." },
    { nombre: "Traumatología y Ortopedia", 
        imagen: "traumatologia.jpg",
        descripcion: "Cuidado de huesos, articulaciones y músculos, desde lesiones hasta rehabilitación." },
    { nombre: "Cardiología", 
        imagen: "cardiologia.jpg",
        descripcion: "Revisión y seguimiento de la salud del corazón y del sistema circulatorio." },
    { nombre: "Pediatría", 
        imagen: "pediatria.jpg",
        descripcion: "Atención médica para bebés, niñas, niños y adolescentes." },
    { nombre: "Nutrición", 
        imagen: "nutricion.jpg",
        descripcion: "Planes de alimentación personalizados para cuidar tu salud y bienestar." },
    {  nombre: "Cirugía Maxilofacial", 
        imagen: "cirugia-maxilofacial.jpg",
        descripcion: "Atención quirúrgica de la boca, la mandíbula y la cara." },
    { nombre: "Cirugía Plástica", 
        imagen: "cirugia-plastica.jpg",
        descripcion: "Procedimientos reconstructivos y estéticos con atención personalizada." },
    { nombre: "Psiquiatría", 
        imagen: "psiquiatria.jpg",
        descripcion: "Acompañamiento profesional para el cuidado de la salud mental." }
  ];
});