function calcularPromedio(notas) {

    let suma = 0;

    for (let i = 0; i < notas.length; i++) {
        suma += notas[i];
    }

    let promedio = suma / notas.length;

    return promedio.toFixed(2);
}

let notasUsuario = [4.5, 3.8, 5.0, 4.2];

console.log(calcularPromedio(notasUsuario));