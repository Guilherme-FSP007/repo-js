const titulo = document.querySelector("h1");

if (titulo) {
    titulo.textContent = "Olá Guilherme";
}

const botao = document.querySelector("button");

if (botao) {
    botao.addEventListener("click", function () {
        titulo.textContent = "Olá Guilherme, tudo bem?";
    });
}

const apw = document.querySelector("p");

if (apw) {
    apw.textContent = "Digite seu nome completo";
}

if (tituloTeste) {
    tituloTeste.textContent = "Título teste alterado pelo JavaScript";


// parte nova

const formulario = document.querySelector("#form-nome");
const inputNome = document.querySelector("#input-nome");
const inputData = document.querySelector("#input-data");
const mensagem = document.querySelector("#mensagem1");

function mostrarMensagem() {
    const nome = inputNome.value;
    const data = inputData.value;

    if (data === "" && nome === "") {
        mensagem.textContent = "Digite seu nome e sua data de nascimento";
        return;
    }
    if (nome === "") {
        mensagem.textContent = "Digite seu nome pirmeiro.";
        return;
    }

     if (data === "") {
        mensagem.textContent = "Digite sua data de nascimento.";
        return;
    }

    mensagem.textContent = "Olá, " + nome + "! Você nasceu em " + data;
    inputNome.value = "";
    inputNome.focus();
}

formulario.addEventListener("submit", function (evento) {
 evento.preventDefault();
 mostrarMensagem();
});