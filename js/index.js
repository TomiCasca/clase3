let notas = 0;
let cantidadDeNotas = 0;
let control = true;

while (control === true){
    let notasIngresadas = prompt("Ingrese una nota");
    notas = notas + parseInt(notasIngresadas);
    cantidadDeNotas++;
    control = confirm("¿Desea ingresar otra nota?");
}

let promedio = notas / cantidadDeNotas;
alert(`El promedio del alumno es: ${promedio}`);
if (promedio >= 7){
    alert("El alumno aprueba la materia");
} else if (promedio >= 4){
    alert("El alumno aprueba pero debe rendir final");
}
else {
    alert("El alumno debe recursar la materia");
}

