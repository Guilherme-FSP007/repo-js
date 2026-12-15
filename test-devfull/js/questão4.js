const valor = 300
const percentual = 50
function calcularDesconto (valor, percentual) {
    return valor * (percentual/100)    
}

function calcularValorFinal (valor, percentual) {
    const desconto = calcularDesconto(valor, percentual);
    return valor - desconto;

}

console.log("Desconto em um produto")
console.log(calcularDesconto (valor, percentual));
console.log(calcularValorFinal (valor, percentual))