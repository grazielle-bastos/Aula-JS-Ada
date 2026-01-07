const prompt = require('readline-sync');

const idade = Number(prompt.question("Qual é a sua idade? "));

//const ehMaiorDeIdade = idade >= 18;

//Estrutura Condicional: if/else
if (idade >= 18) {
    console.log("Maior de idade");
} else {
    console.log("Menor de idade");
}

const mediaDoAluno = 10;

if (mediaDoAluno >= 7) {
    console.log("Aprovado");
    console.log("Parabéns! 😁👍");
} else if (mediaDoAluno < 7 && mediaDoAluno >= 5) {
    console.log("Recuperacao");
} else {
    console.log("Reprovado");
}

// 1. Precisa ser maior de idade
// 2. Precisa ter uma CNH (PPD)

const idadeDaPessoa = 18;
const temCNH = true;

if (idadeDaPessoa >= 18 && temCNH) {
    console.log("Pode dirigir");
} else {
    console.log("Nao pode dirigir");
}