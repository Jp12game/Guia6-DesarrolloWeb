const regexCarnet = /^[A-Za-z]{2}[0-9]{3}$/;
const regexNombre = /^[A-Za-zÁÉÍÓÚáéíóúñÑ ]+$/;
const regexApellido = /^[A-Za-zÁÉÍÓÚáéíóúñÑ ]+$/;
const regexDUI = /^[0-9]{8}-[0-9]$/;
const regexNIT = /^[0-9]{4}-[0-9]{6}-[0-9]{3}-[0-9]$/;
const regexFecha = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[012])\/\d{4}$/;
const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const regexEdad = /^[0-9]+$/;

const carnet = document.getElementById("inputCarnet");
const nombre = document.getElementById("inputNombre");
const apellido = document.getElementById("inputApellido");
const dui = document.getElementById("inputDUI");
const nit = document.getElementById("inputNIT");
const fecha = document.getElementById("inputNacimiento");
const correo = document.getElementById("inputCorreo");
const edad = document.getElementById("inputEdad");

const btnValidar = document.getElementById("idBtnValidar");

btnValidar.addEventListener("click", () => {

    if (!regexCarnet.test(carnet.value)) {
        alert("Carnet inválido. Formato correcto: AB123");
        return;
    }

    if (!regexNombre.test(nombre.value)) {
        alert("El nombre solo debe contener letras y espacios.");
        return;
    }

    if (!regexApellido.test(apellido.value)) {
        alert("El apellido solo debe contener letras y espacios.");
        return;
    }
    if (!regexDUI.test(dui.value.trim())) {
        alert("DUI inválido (Formato: ########-#)");
        return;
    }

    if (!regexNIT.test(nit.value.trim())) {
        alert("NIT inválido (Formato: ####-######-###-#)");
        return;
    }

    if (!regexFecha.test(fecha.value.trim())) {
        alert("Fecha inválida (Formato: dd/mm/yyyy)");
        return;
    }

    if (!regexCorreo.test(correo.value.trim())) {
        alert("Correo electrónico inválido.");
        return;
    }

    if (!regexEdad.test(edad.value.trim())) {
        alert("La edad debe contener solo números.");
        return;
    }

    alert("Datos validados correctamente.");
});