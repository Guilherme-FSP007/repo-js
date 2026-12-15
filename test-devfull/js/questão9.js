const precoHamburguer = 25;
const precoBebida = 7;
const qtdHamburguer = 5;
const qtdBebida = 5;
const entrega = true;

function calcularHamburguer(qtdHamburguer, precoHamburguer){
    return qtdHamburguer * precoHamburguer;
}


function calcularBebida(qtdBebida, precoBebida) {
    return qtdBebida * precoBebida;
}


function calcularEntrega(entrega) {
    if (entrega)
        return 10;   
    return 0;
}

function finalizarPedido(qtdHamburguer, precoHamburguer, qtdBebida, precoBebida, entrega ) {
    const totalHamburguer =  calcularHamburguer(qtdHamburguer, precoHamburguer);
    const totalBebida = calcularBebida(qtdBebida, precoBebida);
    const totalEntrega = calcularEntrega(entrega);
    return (totalHamburguer + totalBebida + totalEntrega);
}


console.log("Pedido de uma hamburgueria");
console.log(finalizarPedido(qtdHamburguer, precoHamburguer, qtdBebida, precoBebida, entrega ));