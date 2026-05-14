import { Personagem } from "./Personagens";

export class Priest extends Personagem {
  constructor(
    nome: string,
    vidaMaxima: number
  ) {
    const vidaMaximaValida = Math.min(Math.max(1, vidaMaxima), 8000);

    super(
      `${nome} Priest`,
      0,   
      0,   
      0,  
      0,   
      0, 
      vidaMaximaValida
    );
  }

  atacar(alvo: Personagem): void {
    if (!alvo.estaVivo) {
      console.log(`${alvo.nome} já está derrotado!`);
      return;
    }

    const converteu = Math.random() * 100 < 40;

    if (converteu) {
      console.log(
        `${this.nome} converteu ${alvo.nome}! ` +
        `A batalha encerrou. ${this.nome} é vitorioso!`
      );
      alvo.vidaAtual = 0;
    } else {
      console.log(
        `${this.nome} tentou converter ${alvo.nome}, mas falhou...`
      );
      alvo.contra_atacar(this);
    }
  }

  contra_atacar(agressor: Personagem): void {
    if (!this.estaVivo) return;

    console.log(`${this.nome} tenta converter ${agressor.nome} em contra-ataque!`);

    const converteu = Math.random() * 100 < 40;

    if (converteu) {
      console.log(
        `${this.nome} converteu ${agressor.nome} no contra-ataque! ` +
        `A batalha encerrou. ${this.nome} é vitorioso!`
      );
      agressor.vidaAtual = 0;
    } else {
      console.log(`${this.nome} falhou ao converter ${agressor.nome} no contra-ataque.`);
    }
  }

  aprimorar_habilidade_principal(): void {
    throw new Error("Este personagem não pode executar esta ação");
  }

  regenerar_vida(): void {
    const cura = Math.floor(this.vidaMaxima * 0.10);
    this.vidaAtual = this.vidaAtual + cura;
    console.log(
      `${this.nome} regenerou ${cura} de vida. ` +
      `Atual: ${this.vidaAtual}/${this.vidaMaxima}`
    );
  }
}