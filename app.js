const btnSumar = document.querySelector("#btn-sumar");
const btnRestar = document.querySelector("#btn-restar");
const btnReiniciar = document.querySelector("#btn-reiniciar");
const textoValor = document.querySelector("#valor");

const CLAVE_STORAGE = "mi_contador_valor";
let contador = Number(localStorage.getItem(CLAVE_STORAGE)) || 0;

function actualizarVista() {
  textoValor.textContent = contador;
  textoValor.classList.toggle("positivo", contador > 0);
  textoValor.classList.toggle("negativo", contador < 0);
  localStorage.setItem(CLAVE_STORAGE, contador);
}

btnSumar.addEventListener("click", () => {
  contador += 1;
  actualizarVista();
});

btnRestar.addEventListener("click", () => {
  contador -= 1;
  actualizarVista();
});

btnReiniciar.addEventListener("click", () => {
  contador = 0;
  actualizarVista();
});

document.addEventListener("keydown", (evento) => {
  if (evento.key === "+" || evento.key === "ArrowUp") {
    contador += 1;
    actualizarVista();
  } else if (evento.key === "-" || evento.key === "ArrowDown") {
    contador -= 1;
    actualizarVista();
  } else if (evento.key.toLowerCase() === "r") {
    contador = 0;
    actualizarVista();
  }
});

actualizarVista();