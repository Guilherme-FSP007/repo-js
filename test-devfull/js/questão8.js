const usuario = "admin"
const senha = "123456"

function verificarUsuario(usuario) {
    if (usuario === "admin")
        return true;
    else
        return false; 
}

function verificarSenha(senha) {
    if (senha === "123456")
        return true;
    else
        return false; 
}

function realizarLogin(usuario, senha) {
    const usuarioVerificado = verificarUsuario(usuario);
    const senhaVerificada = verificarSenha(senha);
    if (usuarioVerificado === false)
        return "O usuário está incorreto.";
    if (senhaVerificada === false)
        return "A senha está incorreta.";
    else 
        return "O login foi realizado com sucesso";
}

console.log("Simulação de login");
console.log(realizarLogin(usuario, senha));