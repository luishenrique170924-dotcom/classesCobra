
let frameRateJogo = 5;

let cobra = new Cobra(20);
let comida = new Comida();

function setup() {
  createCanvas(400, 400);
  comida.criar(400, 400);
}

function draw() {
  frameRate(frameRateJogo);
  background(220);

  cobra.desenhar();
  cobra.mover();
  if (cobra.comer(comida.x, comida.y)) {
    frameRateJogo += 2;
    comida.criar(400, 400);
  }

  if (cobra.verificarColisao()) {
    gameOver()
  }

  comida.desenhar();
}

// -------------------- Funções --------------------




function gameOver() {
  noLoop();
  text("Game Over!", 160, 200);
}
