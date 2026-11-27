
angular.module('medicomApp')
    .factory('BlogService', function () {
        var articulos = [
            
            {
                imagen: 'img/urgencias-1.jpg',
                descripcion: '¿Sabías qué? En urgencias médicas la atención se prioriza por gravedad clínica para atender primero los casos críticos.'
            },
            {
                imagen: 'img/urgencias-2.jpg',
                descripcion: '¿Sabías qué? Dolor en el pecho, dificultad para respirar o pérdida del conocimiento requieren valoración de urgencia inmediata.'
            },
            {
                imagen: 'img/urgencias-3.jpg',
                descripcion: '¿Sabías qué? Contar con un servicio de urgencias las 24 horas permite estabilizar cuadros agudos sin esperar a la mañana siguiente.'
            },

            
            {
                imagen: 'img/imagenologia-1.jpg',
                descripcion: '¿Sabías qué? El ultrasonido utiliza ondas de sonido y no radiación ionizante para observar órganos y tejidos en tiempo real.'
            },
            {
                imagen: 'img/imagenologia-2.jpg',
                descripcion: '¿Sabías qué? Los estudios de imagen permiten detectar alteraciones internas sin necesidad de procedimientos invasivos.'
            },
            {
                imagen: 'img/imagenologia-3.jpg',
                descripcion: '¿Sabías qué? Algunos estudios de imagen requieren ayuno o preparación previa para obtener imágenes más nítidas.'
            },

            
            {
                imagen: 'img/laboratorio-1.jpg',
                descripcion: '¿Sabías qué? Un análisis de sangre de rutina puede detectar alteraciones metabólicas o anemias antes de que aparezcan síntomas.'
            },
            {
                imagen: 'img/laboratorio-2.jpg',
                descripcion: '¿Sabías qué? Seguir las indicaciones de ayuno antes de una toma de muestra evita variaciones en glucosa y lípidos.'
            },
            {
                imagen: 'img/laboratorio-3.jpg',
                descripcion: '¿Sabías qué? Los exámenes clínicos periódicos ayudan a dar seguimiento al tratamiento y prevenir complicaciones.'
            },

            
            {
                imagen: 'img/medicina-general-1.jpg',
                descripcion: '¿Sabías qué? El médico general es el primer punto de contacto para orientarte y canalizarte a una especialidad si hace falta.'
            },
            {
                imagen: 'img/medicina-general-2.jpg',
                descripcion: '¿Sabías qué? Un chequeo preventivo anual ayuda a revisar presión arterial, peso y hábitos cotidianos a tiempo.'
            },
            {
                imagen: 'img/medicina-general-3.jpg',
                descripcion: '¿Sabías qué? Atender síntomas leves desde el inicio evita que infecciones o molestias simples se compliquen.'
            },

            
            {
                imagen: 'img/neurologia-1.jpg',
                descripcion: '¿Sabías qué? Dormir menos de seis horas de forma habitual afecta la memoria, la atención y la recuperación cerebral.'
            },
            {
                imagen: 'img/neurologia-2.jpg',
                descripcion: '¿Sabías qué? Los dolores de cabeza frecuentes, mareos o entumecimiento persistente merecen evaluación neurológica.'
            },
            {
                imagen: 'img/neurologia-3.jpg',
                descripcion: '¿Sabías qué? El sistema nervioso coordina movimientos, sensibilidad y funciones cognitivas en todo el organismo.'
            },

            {
                imagen: 'img/traumatologia-1.jpg',
                descripcion: '¿Sabías qué? Permanecer muchas horas sentado sin pausas sobrecarga la zona lumbar y debilita la postura.'
            },
            {
                imagen: 'img/traumatologia-2.jpg',
                descripcion: '¿Sabías qué? Un esguince mal rehabilitado puede provocar inestabilidad o molestias recurrentes en la articulación.'
            },
            {
                imagen: 'img/traumatologia-3.jpg',
                descripcion: '¿Sabías qué? El fortalecimiento muscular y los estiramientos regulares protegen huesos, tendones y articulaciones.'
            },

            {
                imagen: 'img/cardiologia-1.jpg',
                descripcion: '¿Sabías qué? El corazón late alrededor de 100,000 veces al día para bombear sangre a todo el cuerpo.'
            },
            {
                imagen: 'img/cardiologia-2.jpg',
                descripcion: '¿Sabías qué? La hipertensión arterial suele no dar síntomas evidentes al principio, por lo que conviene medirla periódicamente.'
            },
            {
                imagen: 'img/cardiologia-3.jpg',
                descripcion: '¿Sabías qué? Caminar a paso ligero y reducir el exceso de sal favorecen la salud cardiovascular a largo plazo.'
            },

            {
                imagen: 'img/pediatria-1.jpg',
                descripcion: '¿Sabías qué? Las revisiones pediátricas periódicas permiten vigilar el crecimiento, peso y desarrollo en cada etapa.'
            },
            {
                imagen: 'img/pediatria-2.jpg',
                descripcion: '¿Sabías qué? Mantener al día el esquema de vacunación protege a niñas y niños frente a enfermedades prevenibles.'
            },
            {
                imagen: 'img/pediatria-3.jpg',
                descripcion: '¿Sabías qué? En bebés y niños pequeños la fiebre alta o la deshidratación requieren valoración médica oportuna.'
            },

            {
                imagen: 'img/nutricion-1.jpg',
                descripcion: '¿Sabías qué? La sed es una señal tardía; tomar agua simple durante el día ayuda a mantener la energía y el equilibrio corporal.'
            },
            {
                imagen: 'img/nutricion-2.jpg',
                descripcion: '¿Sabías qué? Combinar verduras, fibra, proteínas adecuadas y porciones equilibradas ayuda a estabilizar la energía diaria.'
            },
            {
                imagen: 'img/nutricion-3.jpg',
                descripcion: '¿Sabías qué? Un plan nutricional personalizado se adapta a tus horarios, gustos y objetivos de salud sin dietas extremas.'
            },

            {
                imagen: 'img/maxilofacial-1.jpg',
                descripcion: '¿Sabías qué? La cirugía maxilofacial atiende alteraciones de los maxilares, la mordida y las estructuras faciales.'
            },
            {
                imagen: 'img/maxilofacial-2.jpg',
                descripcion: '¿Sabías qué? Las muelas del juicio retenidas o mal posicionadas pueden causar dolor, inflamación o infecciones locales.'
            },
            {
                imagen: 'img/maxilofacial-3.jpg',
                descripcion: '¿Sabías qué? Los trastornos de la articulación temporomandibular pueden generar molestias al masticar o chasquidos.'
            },

            {
                imagen: 'img/plastica-1.jpg',
                descripcion: '¿Sabías qué? La cirugía plástica abarca tanto procedimientos reconstructivos como estéticos enfocados en función y armonía.'
            },
            {
                imagen: 'img/plastica-2.jpg',
                descripcion: '¿Sabías qué? Una valoración médica previa permite revisar historial clínico, expectativas reales y cuidados postoperatorios.'
            },
            {
                imagen: 'img/plastica-3.jpg',
                descripcion: '¿Sabías qué? Seguir las indicaciones de reposo y cuidado de cicatrices es clave para una buena recuperación.'
            },

            {
                imagen: 'img/psiquiatria-1.jpg',
                descripcion: '¿Sabías qué? La salud mental es parte esencial del bienestar integral y merece atención sin estigmas.'
            },
            {
                imagen: 'img/psiquiatria-2.jpg',
                descripcion: '¿Sabías qué? La ansiedad persistente, el agotamiento emocional o los cambios prolongados en el sueño son motivos válidos para consultar.'
            },
            {
                imagen: 'img/psiquiatria-3.jpg',
                descripcion: '¿Sabías qué? El diagnóstico y seguimiento psiquiátrico ayudan a recuperar el equilibrio emocional y la calidad de vida.'
            }
        ];

        function obtenerAleatorios(cantidad) {
            var copia = articulos.slice();
            for (var i = copia.length - 1; i > 0; i--) {
                var j = Math.floor(Math.random() * (i + 1));
                var temp = copia[i];
                copia[i] = copia[j];
                copia[j] = temp;
            }
            return copia.slice(0, cantidad);
        }

        return {
            obtenerArticulos: function () {
                return articulos;
            },
            obtenerAleatorios: obtenerAleatorios
        };
    });