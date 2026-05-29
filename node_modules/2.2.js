const prompt = require('prompt-sync')();

let temperatura = Number(prompt("Digite a temperatura: "))
let umidade = Number(prompt("Digite a umidade: "))
console.clear()

let seca 
let calor
let ideal = false
let geada 
let seca1
let ideal1


//temperatura
if(temperatura > 5 && temperatura <30 && umidade >= 40){
    ideal = true
}

else if(temperatura >= 30){
    ideal = false
     clima = "Alerta de calor"
    
}
   else if(temperatura < 30 && temperatura > 20){
        clima = "Quente"
    }
    else if(temperatura > 5 && temperatura <= 20){
        clima = "Frio"
      
     
    }
    else if(temperatura <= 5){
        ideal = false
        clima = "Risco de geada!"
    }
  
    // umidade

if(umidade <= 30){
        ideal = false
        seca1 = "Ar muito seco!"
}
  else if(umidade > 30 && umidade < 50){ 
        seca1 = "Ideal"  
}
else if(umidade >= 50){
    seca1 = "Alerta de chuva!"
}
if(ideal == true){
    console.log(ideal1)
}

// resultado
else if(ideal == false){
    console.log("Umidade:", umidade, "% ", seca1)
    console.log("Temperatura:", temperatura, "°C ", clima)
}
