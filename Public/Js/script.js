const numero1 = document.getElementById("numero1");
const numero2 = document.getElementById("numero2");
const btn = document.getElementById("btn");
const mensaje = document.getElementById("mensaje");
btn.onclick = function () {
    const n1 = numero1.valueAsNumber;
    const n2 = numero2.valueAsNumber;
    const resultado = suma(n1, n2);
    mensaje.textContent = "Resultado es: " + resultado;
};
btnresta.onclick = function () {
    const n1 = numero1.valueAsNumber;
    const n2 = numero2.valueAsNumber;
    const resultado = resta(n1, n2);
    mensaje.textContent = "Respuesta: " + resultado;
};
btnmulti.onclick = function () {
    const n1 = numero1.valueAsNumber;
    const n2 = numero2.valueAsNumber;
    const resultado = multiplicacion(n1, n2);
    mensaje.textContent = "Respuesta: " + resultado;
};