//Exercício 12: complexidade_decisao.js O que fazer: Demonstre em um único arquivo
//a aplicação prática de boas práticas de decisão: use um operador ternário simples
//para realizar uma atribuição rápida de texto em uma linha e, logo abaixo, utilize um
//bloco if/else tradicional para simular a execução de um procedimento robusto que
//demanda múltiplas linhas de código, exibindo o status de progresso das duas
//operações no console. Comando para rodar: node ./complexidade_decisao.js
//Resultado esperado no terminal: Atribuicao por ternario: Concluida com sucesso.
//Executando bloco tradicional: Procedimento complexo de checagem de logs
//ativado...

let texto = 1
let decisao = texto = 1? "Atribuição por ternario: Concluido com sucesso" : "Não concluido"
console.log(decisao);

if(texto = 1){
    console.log("Executando bloco tradicional: Procedimento complexo de checagem de logs ativado")
}
else{
    console.log("nops")
    }
