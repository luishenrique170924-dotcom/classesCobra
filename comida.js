class Comida {
    constructor () {
        this.x = 0;
        this.y = 0;
        this.tamanho = 20;
    }

    desenhar() {
    fill(255, 0, 0);
    rect(this.x, this.y, this.tamanho, this.tamanho);
    }

    criar(widhtTela, heightTela) {
  let cols = floor(widhtTela / this.tamanho);
  let rows = floor(heightTela / this.tamanho);
  this.x = floor(random(cols)) * this.tamanho;
  this.y = floor(random(rows)) * this.tamanho;
    }



}