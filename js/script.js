const equipoLocal = "Argentina";

const equipoVisitante = "Brasil";

const grupo = "Grupo A";

let golesArgentina = 2;

let golesBrasil = 1;

alert(
"Bienvenido al Sistema del Mundial. Próximo partido: "
+ equipoLocal
+ " vs "
+ equipoVisitante
+ " - "
+ grupo
);

if(golesArgentina > golesBrasil){

alert("Argentina ganó el encuentro");

}

else{

alert("Argentina perdió o empató");

}