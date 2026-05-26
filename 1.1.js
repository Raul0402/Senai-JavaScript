const prompt = require('prompt-sync')();

let nome = prompt("Digite o nome do aluno: ");
let notas = [];
for (let i = 0; i < 3; i++) {
notas[i] = Number(prompt("Digite a sua nota: "));
}
let media = 0;
for (let i = 0; i < 3; i++) {
media += notas[i];
}
media /= 3;
if (media <= 5){
    console.log(nome,"Reprovado");
}
else if (media > 5 && media < 7){
    console.log(nome,"Recuperação");
}
else {
    console.log(nome, "Aprovado");
}