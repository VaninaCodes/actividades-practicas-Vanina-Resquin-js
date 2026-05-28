const notas = [5, 8, 6, 3,9];
let suma = 0;
let promedio;

for(let i = 0; i < notas.length; i++){
    suma = suma + notas[i];
};
promedio = suma / notas.length;
if(promedio >= 6){
    console.log("Aprobado");
}
else{
    console.log("Desaprobado");
}
console.log(promedio);