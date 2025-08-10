// Pairs a asociar
const pairs = [
  ["Mesoamérica", "Olmecas"],
  ["Poblamiento tardío", "14.000 años"],
  ["Agricultura", "Neolítico"],
  ["Esclavos", "Jerarquía social"],
  ["Etiopía", "Australopithecus"]
];

// Crear array plano de términos
let terms = pairs.flat();

// Función para mezclar array (Fisher-Yates)
function shuffle(array) {
  for (let i = array.length -1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i+1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

// Verifica que no haya pares juntos en el array
function noParesJuntos(arr) {
  for(let i=0; i<arr.length -1; i++) {
    for(const [a,b] of pairs) {
      if ((arr[i] === a && arr[i+1] === b) || (arr[i] === b && arr[i+1] === a)) {
        return false;
      }
    }
  }
  return true;
}

// Mezcla hasta que no haya pares juntos
do {
  shuffle(terms);
} while(!noParesJuntos(terms));

// Crear el contenedor grid (5x2)
const grid = document.createElement("div");
grid.style.display = "grid";
grid.style.gridTemplateColumns = "repeat(5, 160px)";
grid.style.gridTemplateRows = "repeat(2, 60px)";
grid.style.gap = "12px";
grid.style.fontFamily = "Arial, sans-serif";
grid.style.margin = "40px auto";
grid.style.width = "max-content";
document.body.appendChild(grid);

let firstSelection = null;
let secondSelection = null;
let blockClick = false;

// Función que chequea si dos términos forman un par válido
function isPair(a, b) {
  return pairs.some(([x,y]) => (x === a && y === b) || (y === a && x === b));
}

// Crear botones y añadir funcionalidad
terms.forEach(term => {
  const btn = document.createElement("button");
  btn.textContent = term;
  btn.style.fontSize = "16px";
  btn.style.cursor = "pointer";
  btn.style.border = "2px solid #555";
  btn.style.borderRadius = "8px";
  btn.style.backgroundColor = "white";
  btn.style.transition = "background-color 0.3s, border-color 0.3s";
  btn.style.userSelect = "none";
  btn.disabled = false;

  btn.addEventListener("click", () => {
    if(blockClick || btn.classList.contains("correct") || btn === firstSelection) return;

    btn.style.backgroundColor = "#d3d3d3";

    if(!firstSelection) {
      firstSelection = btn;
    } else {
      secondSelection = btn;
      blockClick = true;

      if(isPair(firstSelection.textContent, secondSelection.textContent)) {
        // Correcto
        [firstSelection, secondSelection].forEach(button => {
          button.classList.add("correct");
          button.style.backgroundColor = "#a0dca0";
          button.style.borderColor = "#2d7a2d";
          button.disabled = true;
          button.style.cursor = "default";
        });
        resetSelection();
      } else {
        // Incorrecto
        [firstSelection, secondSelection].forEach(button => {
          button.classList.add("incorrect");
          button.style.backgroundColor = "#e67a7a";
          button.style.borderColor = "#b03030";
        });

        setTimeout(() => {
          [firstSelection, secondSelection].forEach(button => {
            button.classList.remove("incorrect");
            button.style.backgroundColor = "white";
            button.style.borderColor = "#555";
          });
          resetSelection();
        }, 1000);
      }
    }
  });

  grid.appendChild(btn);
});

function resetSelection() {
  firstSelection = null;
  secondSelection = null;
  blockClick = false;
}
