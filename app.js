const casillas = document.querySelectorAll(".casilla");
const estadoTexto = document.querySelector("#estado");
const btnReiniciar = document.querySelector("#reiniciar");
const btnModo2P = document.querySelector("#modo-2p");
const btnModoIA = document.querySelector("#modo-ia");

const combinacionGanadora = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // filas
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columnas
  [0, 4, 8], [2, 4, 6]             // diagonales
];

let tablero = Array(9).fill("");
let turnoActual = "X";
let juegoActivo = true;
let contraIA = false;
let pensandoIA = false;

function buscarLineaIncompleta(ficha) {
  for (const [a, b, c] of combinacionGanadora) {
    const valores = [tablero[a], tablero[b], tablero[c]];
    const cantidadFicha = valores.filter((v) => v === ficha).length;
    const vacios = [a, b, c].filter((idx) => tablero[idx] === "");
    if (cantidadFicha === 2 && vacios.length === 1) {
      return vacios[0];
    }
  }
  return -1;
}

function elegirJugadaIA() {
  // 1. Intentar ganar
  const jugadaGanadora = buscarLineaIncompleta("O");
  if (jugadaGanadora !== -1) return jugadaGanadora;

  // 2. Bloquear victoria de X
  const jugadaBloqueo = buscarLineaIncompleta("X");
  if (jugadaBloqueo !== -1) return jugadaBloqueo;

  // 3. Tomar el centro si está libre
  if (tablero[4] === "") return 4;

  // 4. Elegir una casilla libre al azar
  const libres = tablero
    .map((valor, idx) => (valor === "" ? idx : -1))
    .filter((idx) => idx !== -1);

  if (libres.length === 0) return -1;
  const indiceAleatorio = Math.floor(Math.random() * libres.length);
  return libres[indiceAleatorio];
}

function colocarFicha(indice) {
  tablero[indice] = turnoActual;
  casillas[indice].textContent = turnoActual;
  casillas[indice].classList.add(turnoActual.toLowerCase());
}

function verificarFinPartida() {
  for (const [a, b, c] of combinacionGanadora) {
    if (tablero[a] && tablero[a] === tablero[b] && tablero[a] === tablero[c]) {
      estadoTexto.textContent =
        contraIA && turnoActual === "O" ? "¡Ganó la IA!" : `¡Ganó ${turnoActual}!`;
      casillas[a].classList.add("ganadora");
      casillas[b].classList.add("ganadora");
      casillas[c].classList.add("ganadora");
      juegoActivo = false;
      return true;
    }
  }

  if (!tablero.includes("")) {
    estadoTexto.textContent = "¡Empate!";
    juegoActivo = false;
    return true;
  }

  return false;
}

function turnoDeLaIA() {
  if (!juegoActivo || !contraIA || turnoActual !== "O") return;

  pensandoIA = true;
  estadoTexto.textContent = "Turno de: O (IA pensando...)";

  setTimeout(() => {
    const jugada = elegirJugadaIA();
    if (jugada !== -1 && juegoActivo) {
      colocarFicha(jugada);
      if (!verificarFinPartida()) {
        turnoActual = "X";
        estadoTexto.textContent = "Turno de: X";
      }
    }
    pensandoIA = false;
  }, 350);
}

function reiniciarPartida() {
  tablero = Array(9).fill("");
  turnoActual = "X";
  juegoActivo = true;
  pensandoIA = false;
  estadoTexto.textContent = "Turno de: X";
  casillas.forEach((casilla) => {
    casilla.textContent = "";
    casilla.classList.remove("x", "o", "ganadora");
  });
}

function cambiarModo(nuevoModoIA) {
  contraIA = nuevoModoIA;
  btnModo2P.classList.toggle("activo", !contraIA);
  btnModoIA.classList.toggle("activo", contraIA);
  reiniciarPartida();
}

casillas.forEach((casilla, indice) => {
  casilla.addEventListener("click", () => {
    if (!juegoActivo || pensandoIA || tablero[indice] !== "") return;
    if (contraIA && turnoActual === "O") return;

    colocarFicha(indice);

    if (verificarFinPartida()) return;

    turnoActual = turnoActual === "X" ? "O" : "X";
    estadoTexto.textContent = `Turno de: ${turnoActual}`;

    if (contraIA && turnoActual === "O") {
      turnoDeLaIA();
    }
  });
});

btnReiniciar.addEventListener("click", reiniciarPartida);
btnModo2P.addEventListener("click", () => cambiarModo(false));
btnModoIA.addEventListener("click", () => cambiarModo(true));
