# 🏥 MEDICOM — Plataforma Web de Servicios Médicos

Aplicación web integral para la gestión y consulta de servicios médicos, catálogo de especialidades, blog informativo, agendamiento/modificación de citas y panel de administración.

🌐 **Demo en vivo:** (https://medicomweb.infinityfree.me/public/index.html)

---

## ✨ Características Principales

* **Portal Informativo:** Sección principal con accesos rápidos a servicios clave (Urgencias, Imagenología, Laboratorio, Medicina general), información institucional (`nosotros.html`), blog médico y formulario de contacto.
* **Catálogo y Especialidades:** Consulta dinámica de servicios médicos y especialidades disponibles.
* **Gestión de Citas:** Módulo interactivo para agendar nuevas citas médicas y reprogramar citas existentes (`agendar.js`, `cambiar_cita.js`).
* **Autenticación y Panel Administrativo:** Inicio de sesión (`login.html`) y módulo de administración (`admin.js`) para el control interno de servicios y registros.

---

## 🛠️ Tecnologías Utilizadas

* **Frontend:** HTML5, CSS3, Bootstrap, JavaScript, AngularJS (`angular.min.js`)
* **Backend:** PHP
* **Base de Datos:** MySQL / MariaDB
* **Servidor Local de Desarrollo:** XAMPP / LAMPP

---

## 📂 Estructura del Proyecto

```text
medicom/
├── app/                  # Endpoints y lógica del servidor en PHP
└── public/               # Vistas HTML, estilos y controladores AngularJS
    ├── index.html
    ├── login.html
    ├── nosotros.html
    └── js/
        ├── app.js
        ├── admin.js
        ├── agendar.js
        ├── blog.js
        ├── cambiar_cita.js
        ├── catalogo.js
        ├── contacto.js
        ├── datos.js
        ├── especialidad.js
        ├── especialidades.js
        └── login.js
