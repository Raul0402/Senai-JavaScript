//Exercício 9: tabela_logica.js O que fazer: Escreva um script que execute e mostre de
//forma organizada no terminal o resultado real de três operações com operadores
//lógicos: o operador E (&&) operando duas condições verdadeiras , o operador OU
//(||) operando pelo menos uma condição verdadeira e o operador NAO (!) invertendo
//um termo verdadeiro. Comando para rodar: node ./tabela_logica.js Resultado
//esperado no terminal: Teste E: true Teste OU: true Teste NAO: false

const q = true
const w = true
const r = false

let E = q && w
let OU = q || r
let NAO = !q

console.log(`Teste E: ${E} Teste OU: ${OU} Teste NAO: ${NAO}`);
