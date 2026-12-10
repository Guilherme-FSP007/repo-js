const titulo = document.querySelector("h1");

if (titulo) {
    titulo.textContent = "Titulo alterado pelo JavaScript";
}

const botao = document.querySelector("button");

if (botao) {
    botao.addEventListener("click", function () {
        console.log("O botão foi clicado!");
    });
}

const apw = document.querySelector("p");

if (apw) {
    apw.textContent = "Digite seu nome completo";
}