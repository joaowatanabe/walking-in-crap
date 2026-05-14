import promptSync from "prompt-sync";

export class Personagem {
  private _nome: string;
  private _forca: number;
  private _habilidadeMental: number;
  private _poderDeAtaque: number;
  private _esquiva: number;
  private _resistencia: number;
  private _vidaAtual: number;
  private _vidaMaxima: number;

  constructor(
    nome: string,
    forca: number,
    habilidadeMental: number,
    poderDeAtaque: number,
    esquiva: number,
    resistencia: number,
    vidaMaxima: number,
  ) {
    this._nome = nome;
    this._forca = forca;
    this._habilidadeMental = habilidadeMental;
    this._poderDeAtaque = poderDeAtaque;
    this._esquiva = esquiva;
    this._resistencia = resistencia;
    this._vidaMaxima = vidaMaxima;
    this._vidaAtual = vidaMaxima;
  }

  get nome(): string {
    return this._nome;
  }
  get forca(): number {
    return this._forca;
  }
  get habilidadeMental(): number {
    return this._habilidadeMental;
  }
  get poderDeAtaque(): number {
    return this._poderDeAtaque;
  }
  get esquiva(): number {
    return this._esquiva;
  }
  get resistencia(): number {
    return this._resistencia;
  }
  get vidaAtual(): number {
    return this._vidaAtual;
  }
  get vidaMaxima(): number {
    return this._vidaMaxima;
  }
  get estaVivo(): boolean {
    return this._vidaAtual > 0;
  }

  set nome(valor: string) {
    this._nome = valor;
  }
  set forca(valor: number) {
    this._forca = valor;
  }
  set habilidadeMental(valor: number) {
    this._habilidadeMental = valor;
  }
  set poderDeAtaque(valor: number) {
    this._poderDeAtaque = valor;
  }
  set esquiva(valor: number) {
    this._esquiva = valor;
  }
  set resistencia(valor: number) {
    this._resistencia = valor;
  }
  set vidaMaxima(valor: number) {
    this._vidaMaxima = valor;
  }
  set vidaAtual(valor: number) {
    this._vidaAtual = Math.min(Math.max(0, valor), this._vidaMaxima);
  }

  atacar(alvo: Personagem): void {}
  contra_atacar(agressor: Personagem): void {}
  aprimorar_habilidade_principal(): void {}
  regenerar_vida(): void {}

  exibirStatus(): void {
    console.log(
      `[${this._nome}]  ${this._vidaAtual}/${this._vidaMaxima} | ` +
        `Ataque: ${this._poderDeAtaque} |  Resistência: ${this._resistencia} | ` +
        `Esquiva: ${this._esquiva}`,
    );
  }
}
