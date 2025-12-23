const phrases = [
  "Eu te quero muito!",
  "Cada detalhe seu deixa tudo mais bonito",
  "Seu jeito aquece o coração",
  "É impossível não sorrir com você",
  "Você faz os dias mais leves",
  "Mesmo de longe, você se faz presente",
  "Você é especial demais",
  "Voce é incrivelmente linda e perfeita",
  "TE AMO MUITO! <3",
];

const phraseBox = document.getElementById("phraseBox");
const decorArea = document.getElementById("decorArea");
const tree = document.getElementById("tree");

let index = 0;

showPhrase();

function showPhrase() {
  phraseBox.textContent = phrases[index];
  phraseBox.style.opacity = 1;

  document.body.onclick = () => {
    phraseBox.style.opacity = 0;
    setTimeout(addDecoration, 400);
    document.body.onclick = null;
  };
}

function addDecoration() {
  if (index >= phrases.length - 1) {
    addStar();
    return;
  }

  const ball = document.createElement("div");
  ball.className = "ball";

  const colors = ["#ff4d4d", "#ffd700", "#4dd2ff", "#ff69b4", "#7CFF6B"];
  ball.style.background = colors[index % colors.length];

  /* POSIÇÃO REAL — DE BAIXO PRA CIMA */
  const rows = 4;
  const cols = 2;

  const row = Math.floor(index / cols);
  const col = index % cols;

  const rowHeight = decorArea.clientHeight / rows;
  const y = decorArea.clientHeight - (row + 1) * rowHeight + rowHeight * 0.35;

  const maxWidth = decorArea.clientWidth * (1 - row / rows);
  const x =
    decorArea.clientWidth / 2 +
    (col === 0 ? -maxWidth * 0.25 : maxWidth * 0.25);

  ball.style.left = `${x}px`;
  ball.style.top = `${y}px`;

  decorArea.appendChild(ball);

  index++;
  setTimeout(showPhrase, 600);
}

function addStar() {
  const star = document.createElement("div");
  star.className = "star";
  star.textContent = "⭐";
  decorArea.appendChild(star);

  tree.classList.add("glow");

  phraseBox.textContent = phrases[phrases.length - 1];
  phraseBox.style.opacity = 1;
}
