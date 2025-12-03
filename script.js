// Variable: es un espacio de memoria reservado para almacenar información importante dl programa.

const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");


menuBtn.addEventListener("click", () => {
  nav.style.display = nav.style.display === "block" ? "none" : "block";
});

const saludo = document.getElementById("saludo");
const botonGuardar = document.getElementById("guardarNombre");

botonGuardar.addEventListener("click", () => {
  const nombre = prompt("Ingrese su nombre:");
  if (nombre) {
    localStorage.setItem("nombreUsuario", nombre);
    saludo.textContent = `${nombre}!`;
  }
});


let cliente;
let edad = null;
let nombre = "Alan";

if (edad !== null && edad !== undefined) {
  console.log(`Tienes ${edad} años`);
} else {
  if (nombre) {
    console.log(`Bienvenido, ${nombre}`);
  } else {
    console.log("Información incompleta");
  }
}