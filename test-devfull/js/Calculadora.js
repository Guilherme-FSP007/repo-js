// Estrutura
function somar(num1, num2) {
    if (verificarTipo(num1, num2)) {
        verificarTipo(num1, num2);
    }
     return num1 + num2;
}

function verificarTipo(numero1, numero2) {
    if (typeof numero1 !== "number" || typeof numero2 !== "number") {
        return "Erro: os parâmetros devem ser números.";
    }
}

function subtrair(num1, num2) {
    return num1 - num2;
}

function multiplicar(num1, num2) {
    return num1 * num2;
}

function dividir(num1, num2) {
    if (num2 === 0) {
        return "Erro: o divisor deve ser acima de zero."
    }

    return num1 / num2;
}

// Calculadora
const condicao = 1;
const num1 = 10;
const num2 = 5;
console.log("Calculadora")
// condição 1 = soma, 2 = subtração, 3 = multiplicação, 4 = divisão 
function calculadora(num1, num2, condicao) {
    if (condicao === 1) {
        return somar(num1, num2);
    }

    if (condicao === 2) {
        return subtrair(num1, num2);
    }

    if (condicao === 3) {
        return multiplicar(num1, num2);
    }

    if (condicao === 4) {
        return dividir(num1, num2);
    }
}

console.log(calculadora(num1, num2, condicao));