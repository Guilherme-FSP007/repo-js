const horasTrabalhadas = 200
const valorHora = 7.50

function calcularSalarioBruto (horasTrabalhadas, valorHora) {
    return horasTrabalhadas * valorHora 
       
}

function calcularDescontoSalario (salarioBruto) {
    return salarioBruto * 0.1;
}

function calcularSalarioLiquido (horasTrabalhadas, valorHora) {
    const salarioBruto = calcularSalarioBruto (horasTrabalhadas, valorHora);
    const desconto = calcularDescontoSalario (salarioBruto);
    return salarioBruto - desconto;

}

console.log("Cálculo de horas trabalhadas: ")
console.log(calcularSalarioLiquido (horasTrabalhadas, valorHora))