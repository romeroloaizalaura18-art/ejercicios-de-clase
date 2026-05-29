function convertirMoneda(monto, monedaDestino) {

    let tasaUSD = 4000;
    let tasaEUR = 4500;

    if (monedaDestino === "USD") {

        return (monto / tasaUSD).toFixed(2);

    } else if (monedaDestino === "EUR") {

        return (monto / tasaEUR).toFixed(2);

    } else {

        return "Moneda no válida";
    }
}

console.log(convertirMoneda(100000, "USD"));
console.log(convertirMoneda(100000, "EUR"));