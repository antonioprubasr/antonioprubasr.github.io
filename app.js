const btnSumar = document.querySelector("#btn-sumar");
const textoValor = document.querySelector("#valor");

let contador = 0;

btnSumar.addEventListener("click", () => {
  contador += 2;
  textoValor.textContent = contador;
});