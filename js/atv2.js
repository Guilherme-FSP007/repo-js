//1.Crachá da feira de tecnologia

const nome = "Leon S. Kennedy";
let idade = 51;
const estudante = true;
const endereco = null;

console.log(nome);
console.log(idade);
console.log(estudante);
console.log(endereco);

console.log(typeof nome); //string
console.log(typeof idade); //number
console.log(typeof estudante); //boolean

//2.Caixa da cantina

const suco = 4;
const sanduba = 8;
const cliente = 30;
let total = 0;
let troco = 0;

total = 3 * suco + 2 * sanduba;
troco = cliente - total;

console.log("Valor total da compra: ", total);
console.log("Troco do Cliente: ", troco);

//3.Resultado do bimestre

const n1 = 6;
const n2 = 8;
let media;

media = (n1 + n2) / 2;

if (media >= 7) {
    console.log("Aluno aprovado!");
    console.log("Sua Média é: ", media);
} else {
    console.log("Aluno em recuperação!");
    console.log("Sua Média é: ", media);
}

const n3 = 6;
const n4 = 7;
let media2;

media2 = (n3 + n4) / 2;

if (media2 >= 7) {
    console.log("Aluno aprovado!");
    console.log("Sua Média é: ", media2);
} else {
    console.log("Aluno em recuperação!");
    console.log("Sua Média é: ", media2);
}

//4.limite de idade do torneio

const idade1 = 17;
const idade2 = 18;
const idade3 = 19;

if (idade1 <= 18) {
    console.log("Aceito no torneio!");
    console.log("Sua idade é: ", idade1);
} else {
    console.log("Negado no torneio!");
    console.log("Sua idade é: ", idade1);
}
if (idade2 <= 18) {
    console.log("Aceito no torneio!");
    console.log("Sua idade é: ", idade2);
} else {
    console.log("Negado no torneio!");
    console.log("Sua idade é: ", idade2);
}
if (idade3 <= 18) {
    console.log("Aceito no torneio!");
    console.log("Sua idade é: ", idade3);
} else {
    console.log("Negado no torneio!");
    console.log("Sua idade é: ", idade3);
}

//5.conferencia do pedido

const pedida = 25;
const entregue = 10;

if (pedida === entregue) {
    console.log("Pedido completo");
} else {
    console.log("Conferir entrega!");
}

const pedida1 = 25;
const entregue1 = 25;

if (pedida1 === entregue1) {
    console.log("Pedido completo!");
} else {
    console.log("Conferir entrega!");
}

//6.Dupla com turmas

const turma1 = 20;
const turma2 = 24;

if (turma1 % 2 == 0 && turma2 % 2 == 0) {
    console.log("Turmas com quantidades pares!")
    console.log("Duplas fechadas!")
} else {
    console.log("Turmas com quantidades impares!")
    console.log("Sobrará alguem!")
}

const turma3 = 20;
const turma4 = 23;

if (turma4 % 2 == 0 && turma3 % 2 == 0) {
    console.log("Turmas com quantidades pares!")
    console.log("Duplas fechadas!")
} else {
    console.log("Turmas com quantidades impares!")
    console.log("Sobrará alguem!")
}

//7.Senhas de atendimento

for (let senha = 1; senha <= 10; senha++) {
    console.log("Senha ", senha);
}
//8. tabuada de um numero
const p = 4;
for(let number = 1; number <= 10; number++) {
        console.log( p + " x" , number + " = ",p*number );
}

//9.distribuição dos armários

for(let arm = 1; arm <=20; arm++) {
    if (arm % 2 === 0)
        console.log("Ármario ", arm, "- Turma A");
    else 
        console.log("Ármario ", arm, "- Turma B");
} 


//10. meta de economia da turma

let money = 0;
const guarda = 15;
const semana = 8;
let saldo = 0;
const meta = 100;

saldo = guarda * semana;

for(let sem = 0; sem <=8; sem++) {
    console.log("semana", sem, "=", guarda*sem);
}
