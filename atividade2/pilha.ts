import { Stack } from "./Stack.ts";
import readlineSync from "readline-sync";

const livros = new Stack<string>();

let opcao: number;

do {
  console.log("\n=== BEM-VINDO AO SISTEMA DE LIVROS ===");
  console.log("1 - Adicionar novo livro");
  console.log("2 - Listar todos os livros da pilha");
  console.log("3 - Retirar um livro da pilha");
  console.log("0 - Sair");

  opcao = readlineSync.questionInt("\nDigite a opcao desejada: ");

  switch (opcao) {
    case 1:
      let adicionarMais = true;
      while (adicionarMais) {
        const nome = readlineSync.question("\nDigite o nome do livro: ");
        livros.push(nome);
        console.log("\nLivro adicionado com sucesso!");
        adicionarMais = readlineSync.keyInYNStrict("Deseja adicionar mais um livro?");
      }
      break;

    case 2:
      console.log("\nLista de livros na pilha:");
      livros.printStack();
      break;

    case 3:
      if (livros.isEmpty()) {
        console.log("\nA pilha esta vazia!");
      } else {
        const confirma = readlineSync.keyInYNStrict("Deseja retirar o ultimo livro adicionado?");
        if (confirma) {
          const removido = livros.pop();
          console.log(`\nLivro removido: ${removido}`);
        }
      }
      break;

    case 0:
      console.log("\nPrograma finalizado.");
      break;

    default:
      console.log("\nOpção invalida.");
  }

} while (opcao !== 0);
