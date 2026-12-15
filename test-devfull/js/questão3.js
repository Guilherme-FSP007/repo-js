let nota1 = 6
let nota2 = 4
let nota3 = 5

function calcularmedia(nota1,nota2,nota3) {
    return (nota1+nota2+nota3)/3
}

console.log("Média e situação do aluno")

function verificarsituação(nota1,nota2,nota3) {
    const media = calcularmedia(nota1,nota2,nota3)
    
    if(media >= 7){ 
        return "Aprovado"
    }

    if(media >=5 && media <7) {
        return "Recuperação"
    }

    if (media <5) {  
        return "Reprovado"
    }

}
console.log(calcularmedia(nota1,nota2,nota3));
console.log(verificarsituação(nota1,nota2,nota3));