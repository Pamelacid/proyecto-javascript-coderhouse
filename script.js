// Variable: es un espacio de memoria reservado para almacenar información importante dl programa.

const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");


menuBtn.addEventListener("click", () => {
  nav.style.display = nav.style.display === "block" ? "none" : "block";
});

//Declaracion
let cliente;
//Adignacion valores
let edad = null;
let nombre = "Carlos";
//insializar variables

if (edad !== null && edad !== undefined) {
  console.log(`Tienes ${edad} años`);
} else {
  if (nombre) {
    console.log(`Bienvenido, ${nombre}`);
  } else {
    console.log("Información incompleta");
  }
}

function saludar() {
    console.log("¡Hola, mundo!");
}

let alumnos = 10;
if (alumnos <= 9) {
    console.log("Aun te queda espacio para incluir alumnos");
} else {
    console.log("Sin espacio, elimina un alumno o contrata el plan premium");
}

  let tiempoInactividad;
    const limite = 10000; // 1 minuto en milisegundos

    function activarModo() {
      alert("Has estado inactivo más de 1 minuto. ¿Quieres volver a activar?.");
      // Aquí puedes poner el código que quieras: cambiar tema, cerrar sesión, etc.
    }

    function reiniciarContador() {
      clearTimeout(tiempoInactividad);
      tiempoInactividad = setTimeout(activarModo, limite);
    }

    // Eventos que detectan actividad del usuario
    window.addEventListener("mousemove", reiniciarContador);
    window.addEventListener("keydown", reiniciarContador);
    window.addEventListener("scroll", reiniciarContador);
    window.addEventListener("click", reiniciarContador);

    // Inicia el contador al cargar la página
    reiniciarContador();