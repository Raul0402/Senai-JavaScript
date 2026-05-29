//SEÇÃO 4: ESTRUTURAS LÓGICAS DE DECISÃO
//● Exercício 10: termometro.js O que fazer: Crie uma constante chamada temperatura
//com o valor numérico 38. Monte uma estrutura condicional clássica usando os
//blocos if, else if e else para avaliar: se a temperatura for maior ou igual a 46 exiba
//"CRÍTICO"; se for maior ou igual a 35 exiba "ALERTA"; caso contrário, exiba
//"ESTÁVEL". Comando para rodar: node ./termometro.js Resultado esperado no
//terminal: ALERTA

const temperatura = 38

if(temperatura >= 46){
    console.log("CRÍTICO")

}
else if(temperatura >= 35){
    console.log("ALERTA")
}
else{
    console.log("ESTÁVEL")
}