const prompt = require("prompt-sync")();

let historique = []
function addition(nombre_1, nombre_2){
   let total = nombre_1 + nombre_2
    console.log(total);
      historique.push( `${nombre_1}+${nombre_2}=${total}`)
}
function soustraction(nombre_1, nombre_2){
   let total = nombre_1 - nombre_2;
    console.log(total);
      historique.push(`${nombre_1}-${nombre_2}=${total}`)
}
function multiplication(nombre_1, nombre_2){
   let total = nombre_1 * nombre_2
    console.log(total);
      historique.push(`${nombre_1}*${nombre_2}=${total}`)
}
function division(nombre_1, nombre_2){
    if(nombre_2 === 0){
    console.log("erreur");
    return;
    }
  else{ let total = nombre_1 / nombre_2
    console.log(total);
      historique.push(`${nombre_1}/${nombre_2}=${total}`)
  }
}
function puissance(nombre_1, nombre_2){
    if( nombre_1 < 0 ){
        console.log("erreur");
        return;
    }
    else{
        let total = Math.pow(nombre_1,nombre_2)
        console.log(total);
        historique.push(`${nombre_1}^${nombre_2}=${total}`)
    }
}
function RacineCarrée(nombre){
    if(nombre<0){
        console.log("erreur");
        return;
    }
    else{
        let total = Math.sqrt(nombre)
        console.log(total);
        historique.push(`sqrt(${nombre})=${total}`);
    }
}
function factorielle(nombre){
    if(nombre<0){
        console.log("erreur");
        return;
    }
    else{
        let total = 1
        for(let i = 1 ; i <= nombre ; i++){
            total *= i
        }
         console.log(total);
        historique.push(`${nombre}!=${total}`);
    }
}
while(true){
let choix =prompt(" entrer votre choix: + , - , * , / , ^ , sqrt , ! , break: ")

if (choix === "break"){
    console.log('fin de progrmme');
    break; 
}
let nombre_1 = Number(prompt(' entrer votre  nombre_1: '));
let nombre_2; 
 if (choix !== "sqrt" && choix !== "!"){
    nombre_2 = Number(prompt('entrer votre nombre_2:  '))
 }
if( choix === "+"){
    addition(nombre_1 , nombre_2)
}
else if( choix === "-"){
    soustraction(nombre_1 , nombre_2)
}
else if( choix === "*"){
    multiplication(nombre_1 , nombre_2)
}
else if( choix === "/"){
    division(nombre_1 , nombre_2)
}
else if( choix === "^"){
    puissance(nombre_1 , nombre_2)
}
else if( choix === "sqrt"){
    RacineCarrée(nombre_1)
}
else if( choix === "!"){
    factorielle(nombre_1)
}
else{
    console.log('erreur');
}
console.log(historique);

}