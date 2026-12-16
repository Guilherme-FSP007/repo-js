//=================================
//ENTRADA E SAIDA DE DADOS BASE
//=================================

const formulario = document.querySelector("#form-nome");
const inputEmail = document.querySelector("#input-email");
const inputSenha = document.querySelector("#input-senha");
const mensagem = document.querySelector("#mensagem1");

function validarCampos(email, senha) {

    if (email === "") {
        mensagem.textContent = "Preencha o e-mail e a senha.";
        return false;
    }

    if (senha === "") {
        mensagem.textContent = "Preencha o e-mail e a senha.";
        return false;
    }
}

function verificarCredenciais(email, senha) {

    const emailUser = "aluno@example.com" ;	
    const passWord = "Aula1234";

    if(email === emailUser && senha === passWord)
        return true;
    return false;
}

function processarCadastro() {
    const email = inputEmail.value;
    const senha = inputSenha.value;

    if(verificarCredenciais(email, senha))
        mensagem.textContent = "Login realizado com sucesso!";
    else
        mensagem.textContent = "E-mail ou senha incorretos.";
    
    inputNome.focus();
}

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    if (validarCampos(inputEmail.value, inputSenha.value) === false) {
        alert("Falta preencher algum campo!");
    }else{
        processarCadastro();
    }
});