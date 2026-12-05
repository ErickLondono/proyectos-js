const entrada1 = document.getElementById("num1");
const entrada2 = document.getElementById("num2");
const tipoOperacion = document.getElementById("tipoOperacion");


const imagen = document.getElementById("imagen");
const boton = document.getElementById("boton");
const resultado = document.getElementById("resultado");


tipoOperacion.addEventListener("change", function() {
    let opcion = tipoOperacion.value;
    if (opcion === "suma") {
        imagen.src = "img/suma.png"
    }else if (opcion === "resta") {
        imagen.src = "img/resta.png"
    }else if (opcion === "multiplicacion") {
        imagen.src = "img/multiplicacion.png"
    }else if (opcion === "division") {
        imagen.src = "img/division.png"
    }else {
        imagen.src = "img/operaciones.png"
    }
})


boton.addEventListener("click", function(){
    let num1 = Number(entrada1.value);
    let num2 = Number(entrada2.value);
    let opcion = tipoOperacion.value;

    if (opcion === "suma") {
        resultado.textContent = `El resultado es: ${num1 + num2}`;
    }else if (opcion === "resta") {
        resultado.textContent = `El resultado es: ${num1 - num2}`;
    }else if (opcion === "multiplicacion") {
        resultado.textContent = `El resultado es: ${num1 * num2}`;
    }else if (opcion === "division") {
        resultado.textContent = `El resultado es: ${num1 / num2}`;
    }
})


