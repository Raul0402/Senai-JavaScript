//Exercício 4: comparacao.js O que fazer: Declare as variáveis idDigitado recebendo o
//texto "10" e idSalvo recebendo o número 10. Imprima o resultado booleano de
//idDigitado == idSalvo e, logo abaixo, o resultado de idDigitado === idSalvo para
//evidenciar visualmente a diferença prática entre a coerção de tipo perigosa e a
//igualdade estrita recomendada. Comando para rodar: node ./comparacao.js
//Resultado esperado no terminal: Resultado com igualdade dupla: true Resultado
//com igualdade tripla: false

const idDigitado = "10"
const idSalvo = 10

console.log(idDigitado === idSalvo)
console.log(idDigitado == idSalvo)