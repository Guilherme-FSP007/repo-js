

//=================================
//ENTRADA E SAIDA DE DADOS BASE
//=================================

const formulario = document.querySelector("#form-nome");
const inputNome = document.querySelector("#input-nome");
const inputIdade = document.querySelector("#input-idade");
const mensagem = document.querySelector("#mensagem1");

const inputProva1 = document.querySelector("#input-prova1");
const inputProva2 = document.querySelector("#input-prova2");
const inputProva3 = document.querySelector("#input-prova3");

const inputFaltas = document.querySelector("#input-faltas")

function validarCampos(nome, idade, prova1, prova2, prova3, faltas) {
    if (nome === ""|| idade === ""|| prova1 === ""|| prova2 === ""|| prova3 === ""|| faltas === "") {
        return false;
    } 
}

function calcularMedia(prova1, prova2, prova3) {
    return (prova1+prova2+prova3)/3;
}

function verificarSituacao(media) {

    let situacao = "";

    if (media >= 7) {
        situacao = "Aprovado";
    }
    if (media < 7 && media >= 5) {
         situacao = "Recuperação";
    }
    if (media < 5) {
         situacao = "Reprovado";
    }

    return situacao;
}

function verificarFrequencia(faltas) {
    let dias = "";

    if (faltas <= 5) {
    dias = "Frequência regular"
    }
    if (faltas > 5) {
    dias = "Frequência Baixa"
    }
    return dias;
}




function processarCadastro() {
    const nome = inputNome.value;
    const idade = Number(inputIdade.value);
    const prova1 = Number(inputProva1.value);
    const prova2 = Number(inputProva2.value);
    const prova3 = Number(inputProva3.value);
    const faltas = Number(inputFaltas.value);

    if(validarCampos(nome, idade, prova1, prova2, prova3, faltas) === false){
        return "Falta preencher algum campo!";
    }

    const media = calcularMedia(prova1, prova2, prova3);
    const situacao =  verificarSituacao(media);
    const dias = verificarFrequencia(faltas);
   
    
    if (nome === "") {
        mensagem.textContent = "Digite seu nome!";
        return;
    }

    if (idade === "") {
        mensagem.textContent = "Digite sua idade!";
        return;
    }

    if (prova1 === "" ) {
        mensagem.textContent = "Digite a nota da sua primeira prova";
    }

    if (prova2 === "" ) {
        mensagem.textContent = "Digite a nota da sua segunda prova";
    }

    if (prova3 === "" ) {
        mensagem.textContent = "Digite a nota da sua terceira prova";
    }

    if (faltas === "" ) {
        mensagem.textContent = "Digite a sua quantidade de faltas";
    }

    const msg = "Nome: " + nome +  "\nIdade: " + idade + " anos" + "\nMédia: " + media + "\nSituação: " + situacao + "\nFaltas: " + faltas + "\nFrequência: " + dias;
    inputNome.focus();

    return msg;

}

function mostrarResultado(){
    return processarCadastro();
}

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    alert(mostrarResultado());
});

