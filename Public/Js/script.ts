import { suma } from "./suma";

const numero1 = document.getElementById("numero1") as HTMLInputElement;
const numero2 = document.getElementById("numero2") as HTMLInputElement;
const btn = document.getElementById("btn") as HTMLButtonElement;
const mensaje = document.getElementById("mensaje") as HTMLParagraphElement;

btn.onclick = function (){
    const n1 = numero1.valueAsNumber;
    const n2 = numero2.valueAsNumber;
    const resultado = suma(n1,n2);
    mensaje.textContent = "RESULTADO " + resultado;
}