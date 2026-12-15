const preco = 5
const quantidade = 20

function calcularSubtotal(preco, quantidade) {
    return preco * quantidade
}

function calcularFrete(subtotal) {
    if (subtotal < 100) 
        return 20;  
    if (subtotal >= 100 && subtotal < 200) 
        return 10;
    else 
        return 0;   
}

function calcularTotal(preco, quantidade) { 
    const subtotal = calcularSubtotal(preco, quantidade);
    const frete = calcularFrete(subtotal);
    return subtotal + frete;
}

console.log("Compra com frete: ")
console.log (calcularTotal(preco, quantidade))