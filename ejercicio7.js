function retirarDinero(saldo, monto) {

    if (monto > saldo) {
        return "Fondos insuficientes";
    } else {
        let nuevoSaldo = saldo - monto;
        return `Retiro exitoso. Nuevo saldo: ${nuevoSaldo}`;
    }
}

console.log(retirarDinero(500000, 100000));
console.log(retirarDinero(50000, 100000));