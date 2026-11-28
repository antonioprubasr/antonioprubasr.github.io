const btnSumar = document.querySelector("#btn-sumar");
const textoValor = document.querySelector("#valor");

let contador = 0;

btnSumar.addEventListener("click", () => {
  contador += 1;
  textoValor.textContent = contador;
});