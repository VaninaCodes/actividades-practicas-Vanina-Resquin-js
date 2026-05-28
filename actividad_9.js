let nombre = "Vanina";
const notas = [10, 6, 8];
let sumaPromedio = 0;
let promedio;

for(let i = 0; i < notas.length; i++){
    sumaPromedio += notas[i];
}
promedio = sumaPromedio / notas.length;

console.log(nombre);
console.log(promedio);

if(promedio >= 7){
    console.log("Muy bueno");
}
else if(promedio >=6){
    console.log("Aprobado");
}
else{
    console.log("Desaprobado")
}