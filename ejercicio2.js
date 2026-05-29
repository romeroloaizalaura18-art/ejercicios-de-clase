function validarContraseña(contraseña) {

    let tiene8Caracteres = contraseña.length >= 8;
    let tieneNumero = /\d/.test(contraseña);
    let tieneMayuscula = /[A-Z]/.test(contraseña);

    return tiene8Caracteres && tieneNumero && tieneMayuscula;
}

console.log(validarContraseña("Hola123"));
console.log(validarContraseña("hola"));