const numbers = [
  [10, 3, 1, 12],
  [9, 13, 16, 2],
  [11, 8, 15, 7],
  [4, 14, 6, 5],
];

const tileColors = {
  1: ["#f06ca8", "#d94e8f"],
  2: ["#8e44ad", "#783796"],
  3: ["#2477d4", "#1f66b5"],
  4: ["#62c7ee", "#43add6"],
  5: ["#1abc9c", "#149f84"],
  6: ["#f5a623", "#d98c12"],
  7: ["#d936b8", "#bd279f"],
  8: ["#2fb344", "#248f36"],
  9: ["#7d4bd1", "#673ab7"],
  10: ["#f47c20", "#db6512"],
  11: ["#2f80ed", "#2269c7"],
  12: ["#f2c94c", "#d8aa24"],
  13: ["#6f2dbd", "#5b239d"],
  14: ["#0f4cbd", "#0b3d99"],
  15: ["#e53935", "#c62828"],
  16: ["#27ae60", "#1f8f4e"],
};

const board = document.querySelector("#board");
const clickedCount = document.querySelector("#clicked-count");
const statusText = document.querySelector("#status");
const resetButton = document.querySelector("#reset-button");

let clicks = 0;

function updateCounter() {
  clickedCount.textContent = clicks;
  statusText.textContent =
    clicks === 16
      ? "¡Completado! Han desaparecido todos los números."
      : `${16 - clicks} números restantes.`;
}

function createTile(number) {
  const tile = document.createElement("button");
  tile.className = "tile";
  tile.type = "button";
  tile.textContent = number;
  tile.setAttribute("aria-label", `Número ${number}`);
  tile.style.setProperty("--tile-color", tileColors[number][0]);
  tile.style.setProperty("--tile-hover-color", tileColors[number][1]);

  tile.addEventListener("click", () => {
    if (tile.classList.contains("hidden")) {
      return;
    }

    tile.classList.add("hidden");
    tile.setAttribute("aria-hidden", "true");
    tile.tabIndex = -1;
    clicks += 1;
    updateCounter();
  });

  return tile;
}

function renderBoard() {
  clicks = 0;
  board.replaceChildren();

  numbers.flat().forEach((number) => {
    board.append(createTile(number));
  });

  clickedCount.textContent = "0";
  statusText.textContent = "Haz click en cualquier número para hacerlo desaparecer.";
}

resetButton.addEventListener("click", renderBoard);

renderBoard();
