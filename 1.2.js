const prompt = require('prompt-sync')();

let ingresso = prompt("Tipo do ingresso:(1) VIP (2) E: ")
let idade = Number(prompt("Idade: "))
let vip
let entrada
if (ingresso == "1" ){
    vip = true
    entrada = true
    console.log ("Entrada permitida")
}
else if (ingresso == "2" && idade >= 18){
    vip = false
    entrada = true
    console.log ("Entrada permitida")
}
else{
    entrada = false
    console.log ("Entrada negada")
}