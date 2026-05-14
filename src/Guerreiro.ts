import { Personagem } from "./Personagens";

export class Guerreiro extends Personagem {
  constructor(
    nome: string,
    forca: number,
    esquiva: number,
    resistencia: number,
    vidaMaxima: number,
  ) {
    const forcaValida = Math.min(Math.max(1, forca), 1000);
    const esquivaValida = Math.min(Math.max(0, esquiva), 50);
    const resistenciaValida = Math.min(Math.max(0, resistencia), 90);
    const vidaMaximaValida = Math.min(Math.max(1, vidaMaxima), 40000);

    super(
      `${nome} Warrior`,
      forcaValida,
      0,
      forcaValida * 10,
      esquivaValida,
      resistenciaValida,
      vidaMaximaValida,
    );
  }

  atacar(alvo: Personagem): void {
    if (!alvo.estaVivo) {
      console.log(`${alvo.nome} já está derrotado!`);
      return;
    }

    const desviou = Math.random() * 100 < alvo.esquiva;
    if (desviou) {
      console.log(`${this.nome} atacou, mas ${alvo.nome} desviou!`);
    } else {
      const danoAbsorvido = this.poderDeAtaque * (alvo.resistencia / 100);
      const danoFinal = Math.max(
        1,
        Math.floor(this.poderDeAtaque - danoAbsorvido),
      );
      alvo.vidaAtual = alvo.vidaAtual - danoFinal;

      console.log(
        `${this.nome} atacou ${alvo.nome}! ` +
          `Dano: ${this.poderDeAtaque} - ${Math.floor(danoAbsorvido)} absorvido = ${danoFinal}. ` +
          `Vida de ${alvo.nome}: ${alvo.vidaAtual}/${alvo.vidaMaxima}`,
      );

      if (!alvo.estaVivo) {
        console.log(`${alvo.nome} foi derrotado!`);
        return;
      }
    }

    alvo.contra_atacar(this);
  }

  contra_atacar(agressor: Personagem): void {
    if (!this.estaVivo) return;

    console.log(`${this.nome} contra-ataca!`);

    const desviou = Math.random() * 100 < agressor.esquiva;
    if (desviou) {
      console.log(
        `${this.nome} tentou contra-atacar, mas ${agressor.nome} desviou!`,
      );
      return;
    }

    const danoAbsorvido = this.poderDeAtaque * (agressor.resistencia / 100);
    const danoFinal = Math.max(
      1,
      Math.floor(this.poderDeAtaque - danoAbsorvido),
    );
    agressor.vidaAtual = agressor.vidaAtual - danoFinal;

    console.log(
      `${this.nome} contra-atacou ${agressor.nome}! ` +
        `Dano: ${this.poderDeAtaque} - ${Math.floor(danoAbsorvido)} absorvido = ${danoFinal}. ` +
        `Vida de ${agressor.nome}: ${agressor.vidaAtual}/${agressor.vidaMaxima}`,
    );

    if (!agressor.estaVivo) {
      console.log(`${agressor.nome} foi derrotado pelo contra-ataque!`);
    }
  }

  aprimorar_habilidade_principal(): void {
    const novaForca = Math.min(
      this.forca + Math.floor(this.forca * 0.1) || 1,
      1000,
    );
    this.forca = novaForca;
    this.poderDeAtaque = novaForca * 10;
    console.log(
      `${this.nome} aprimorou força! Força: ${this.forca} | Ataque: ${this.poderDeAtaque}`,
    );
  }

  regenerar_vida(): void {
    const cura = Math.floor(this.vidaMaxima * 0.05);
    this.vidaAtual = this.vidaAtual + cura;
    console.log(
      `${this.nome} regenerou ${cura} de vida. Atual: ${this.vidaAtual}/${this.vidaMaxima}`,
    );
  }
}
