const cliente = "José";
const quantidade = 5;
const preco = 30;
const subtotal = calcularSubtotal(preco, quantidade);
const valorComDesconto = calcularDesconto(subtotal);

function calcularSubtotal(preco, quantidade) {
    return preco * quantidade;
}

function calcularDesconto(subtotal) {
    if (subtotal < 200)
        return "Não há desconto."
    if (subtotal >= 200 && subtotal < 500)
        return subtotal * 0.1;
    else 
        return subtotal * 0.2;
}

function calcularFrete(valorComDesconto) {
    if (valorComDesconto < 300)
        return 25;
    return 0;
}

function calcularValorFinal(preco, quantidade, subtotal, valorComDesconto) {
    const produto =  calcularSubtotal(preco, quantidade);
    const desconto = calcularDesconto(subtotal);
    const frete = calcularFrete(valorComDesconto);
    return (produto - desconto) + frete;
}


function gerarResumo(cliente, preco, quantidade, subtotal, valorComDesconto) {
    return (cliente, quantidade, preco, calcularSubtotal(preco, quantidade), calcularDesconto(subtotal), calcularFrete(valorComDesconto), calcularValorFinal(preco, quantidade, subtotal, valorComDesconto));
}

console.log("Resumo de uma venda.");
console.log("Cliente: ", cliente);
console.log("Quantidade: ", quantidade);
console.log("Preço unitário: ", preco);
console.log("Subtotal: ", calcularSubtotal(preco, quantidade));
console.log("Desconto: ", calcularDesconto(subtotal));
console.log("Frete: ", calcularFrete(valorComDesconto));
console.log("Total a pagar: ", calcularValorFinal(preco, quantidade, subtotal, valorComDesconto));
