const celsius = 32

function converterTemperatura(celsius) {
    return ((celsius * 1.8) + 32)

}

function classificarTemperatura(celsius) {
    if (celsius < 15) 
        return "Frio";  
    if (celsius >= 15 && celsius <= 25) 
        return "Agradável";
    else 
        return "Quente";   
}

function exibirTemperatura(celsius) {
    const fahrenheit = converterTemperatura(celsius);
    const temperatura = classificarTemperatura(celsius);
    return celsius, converterTemperatura(celsius), classificarTemperatura(celsius);

}

console.log("temperatura em celsius: ", celsius);
console.log("Temperatura em fahrenheit: ", converterTemperatura(celsius));
console.log("classificação: ", classificarTemperatura(celsius));