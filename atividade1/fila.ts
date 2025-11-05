import { Queue } from "./Queue.ts";
import readlineSync from 'readline-sync';


const fila = new Queue<String>();

let opcao: number;

do{
    console.log("\n=== Bem Vindo === ");
    console.log("1- Adicionar novo cliente");
    console.log("2- Listar fila");
    console.log("3- Retirar cliente da fila");
    console.log("0- Sair");

    opcao = readlineSync.questionFloat("\nDigite a opcao desejada: ");

    switch (opcao){
        case 1:
            let adicionarMais = true;
            while (adicionarMais){
                const nome = readlineSync.question("Digite o nome do cliente: ")
                fila.enqueue(nome);
                console.log("\nCliente adicionado com sucesso! ");

                adicionarMais = readlineSync.keyInYNStrict("Deseja adicionar mais um cliente? ")
            }
            break;
        case 2:
            console.log("\nExibir todos os nomes da fila: ")
            fila.printQueue();
            break;
        case 3:
            let Confirma = true;
            while(Confirma){
                Confirma = readlineSync.keyInYNStrict("Confirmar excluimento? ")
                console.log("\nRemover Elemento: " + fila.dequeue());
            }
            break;
        case 0:
            console.log("Encerrando o programa. ");
            break;
        default:
            console.log("\nOpcao invalida.")
            }
    } while (opcao !== 0);

