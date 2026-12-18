const casillas = document.querySelectorAll(".casilla");
const estadoTexto = document.querySelector("#estado");
const btnReiniciar = document.querySelector("#reiniciar");

const combinacionGanadora = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // filas
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columnas
  [0, 4, 8], [2, 4, 6]             // diagonales
];

let tablero = Array(9).fill("");
let turnoActual = "X";
let juegoActivo = true;

function verificarGanador() {
  for (const [a, b, c] of combinacionGanadora) {
    if (tablero[a] && tablero[a] === tablero[b] && tablero[a] === tablero[c]) {
      estadoTexto.textContent = `¡Ganó ${turnoActual}!`;
      casillas[a].classList.add("ganadora");
      casillas[b].classList.add("ganadora");
      casillas[c].classList.add("ganadora");
      juegoActivo = false;
      return;
    }
  }

  if (!tablero.includes("")) {
    estadoTexto.textContent = "¡Empate!";
    juegoActivo = false;
    return;
  }

  turnoActual = turnoActual === "X" ? "O" : "X";
  estadoTexto.textContent = `Turno de: ${turnoActual}`;
}

casillas.forEach((casilla, indice) => {
  casilla.addEventListener("click", () => {
    if (!juegoActivo || tablero[indice] !== "") return;

    tablero[indice] = turnoActual;
    casilla.textContent = turnoActual;
    casilla.classList.add(turnoActual.toLowerCase());
    verificarGanador();
  });
});

btnReiniciar.addEventListener("click", () => {
  tablero = Array(9).fill("");
  turnoActual = "X";
  juegoActivo = true;
  estadoTexto.textContent = "Turno de: X";
  casillas.forEach((casilla) => {
    casilla.textContent = "";
    casilla.classList.remove("x", "o", "ganadora");
  });
});
