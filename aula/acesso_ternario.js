//Exercício 11: acesso_ternario.js O que fazer: Defina a constante booleana
//isAutenticado como true. Em apenas uma linha de código, aplique o operador
//ternário compacto para checar a condição e atribuir a string "Acesso OK" ou
//"Bloqueado" a uma variável de mensagem, exibindo-a na sequência. Comando para
//rodar: node ./acesso_ternario.js Resultado esperado no terminal: Acesso OK

const isAutenticado = true
let status = isAutenticado? "Acesso OK" : "Bloqueado"
console.log(status)