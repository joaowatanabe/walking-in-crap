import promptSync from "prompt-sync";
import { Personagem } from "./Personagens";
import { Guerreiro } from "./Guerreiro";
import { Priest } from "./Padre";
import { numAleatorio } from "./utils/randomizar";

const prompt = promptSync();

const nomes_guerreiros = ["Kratos", "Omni Man", "Leonidas", "Thor", "Achilles"];
const nomes_padres = ["Do Balão", "Fabio de Melo", "Fulano", "Benedito"];

const personagens: Personagem[] = [
  ...nomes_guerreiros.map(
    (nome) =>
      new Guerreiro(
        nome,
        numAleatorio(1, 1000),
        numAleatorio(0, 50),
        numAleatorio(0, 90),
        numAleatorio(1, 40000),
      ),
  ),
  ...nomes_padres.map((nome) => new Priest(nome, numAleatorio(1, 8000))),
];

function vivos(): Personagem[] {
  return personagens.filter((p) => p.estaVivo);
}

function exibirVivos(): void {
  const lista = vivos();
  console.log(`\n==== Personagens vivos (${lista.length}) ====`);
  for (const p of lista) {
    console.log(`  ${p.nome}: ${p.vidaAtual}/${p.vidaMaxima}`);
  }
  console.log("");
}

function sortearDoisDiferentes(lista: Personagem[]): [Personagem, Personagem] {
  const indiceAtacante = Math.floor(Math.random() * lista.length);
  let indiceAlvo: number;

  do {
    indiceAlvo = Math.floor(Math.random() * lista.length);
  } while (indiceAlvo === indiceAtacante);

  return [lista[indiceAtacante] as Personagem, lista[indiceAlvo] as Personagem];
}

console.log("=== Walking in Crap — QUE COMEÇEM OS JOGOS ===\n");
for (const p of personagens) {
  p.exibirStatus();
}

while (vivos().length > 1) {
  prompt("\nTecle ENTER para rodar o próximo round...");

  const lista = vivos();
  const [atacante, alvo] = sortearDoisDiferentes(lista);

  console.log(`\n> ${atacante.nome} vai atacar ${alvo.nome}`);
  atacante.atacar(alvo);

  exibirVivos();
}

const sobreviventes = vivos();
const vencedor = sobreviventes[0];

if (sobreviventes.length === 1 && vencedor) {
  console.log(`${vencedor.nome} venceu a batalha!`);
} else {
  console.log("Todos os personagens foram derrotados. Empate!");
}
