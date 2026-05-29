
console.log(`
    calculadora de propinas
    `)

function calcularPropina(total, porcentaje) {
    let propina = total * (porcentaje / 100);
    let totalFinal = total + propina;

    return totalFinal;
}

console.log(calcularPropina(100000, 10));


console.log(`
    Validación de contraseña
    `)

    function validarContraseña(contraseña) {

    let tiene8Caracteres = contraseña.length >= 8;
    let tieneNumero = /\d/.test(contraseña);
    let tieneMayuscula = /[A-Z]/.test(contraseña);

    return tiene8Caracteres && tieneNumero && tieneMayuscula;
}

console.log(validarContraseña("Hola123"));
console.log(validarContraseña("hola"));
