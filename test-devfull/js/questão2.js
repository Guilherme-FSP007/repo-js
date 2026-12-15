const anoNascimento = 2005;
const anoAtual = 2026;

function calcularidade(anoNascimento, anoAtual) {
    return anoAtual - anoNascimento;
}

console.log("Idade e Maioridade");
console.log(anoNascimento);
console.log(anoAtual);

function Verificaridade(anoNascimento, anoAtual) {
    const idade = calcularIdade(anoNascimento,anoAtual);
    if (idade>= 18)
        console.log(idade + "- Maior de idade");
    else
        console.log(idade + "- Menor de idade.");
}


Verificaridade(anoNascimento, anoAtual)