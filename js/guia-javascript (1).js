

// ==================================================
// 1. VARIÁVEIS, TIPOS E OPERADORES
// ==================================================
/*
// Variáveis guardam informações.
const nome = "Nathan"; // string: texto
let idade = 19; // number: número
const estudante = false; // boolean: verdadeiro ou falso
const endereco = null; // null: nenhum valor

console.log(nome);
console.log(idade);
console.log(estudante);
console.log(endereco);

// typeof mostra o tipo de um valor.
console.log(typeof nome); // string
console.log(typeof idade); // number
console.log(typeof estudante); // boolean


// Operadores matemáticos.
const soma = 10 + 5;
const subtracao = 10 - 5;
const multiplicacao = 10 * 5;
const divisao = 10 / 5;

console.log(soma, subtracao, multiplicacao, divisao);

// Operadores de comparação retornam true ou false.
console.log(idade <= 18); // maior ou igual
console.log(idade === 18); // exatamente igual
console.log(idade !== 20); // diferente


// ==================================================
// 2. CONDICIONAIS E REPETIÇÃO
// ==================================================

const nota = 7;

if (nota >= 7) {
  console.log("Aluno aprovado");
} else {
  console.log("Aluno em recuperação");
} 


// O for repete um trecho de código.
for (let numero = 1; numero < 11; numero++) {
  console.log("Nathan", numero);
}

/*
const num1 = 3;
const num2 = 4;

if (num1 % 2 === 0 && num2 % 2 === 0) {
  console.log("Os números impar");
} else {
  console.log("O número é par");
}
*/



// ==================================================
// 3. FUNÇÕES
// ==================================================

// Funções agrupam instruções que podem ser reutilizadas.
function cumprimentar(pessoa) {
  const saudacao = "Olá, " + pessoa + "!";
  return saudacao;
}

const saudacao = cumprimentar("Carlos");
console.log(saudacao);


function somar(numero1, numero2) {
  return numero1 + numero2;
}
const resultado = somar(3, "A");

console.log(typeof resultado); // string

const num1 = 5;
const num2 = 10;
const condicao = 1;

// 1 - adição
// 2 - subtração
// 3 - multiplicação
// 4 - divisão

function calculadora(num1, num2, condicao) {

  if (condicao === 1) {
    return num1 + num2;
  } if (condicao === 2) {
    return num1 - num2;
  } if (condicao === 3) {
    return num1 * num2;
  } if (condicao === 4) {

    if (num2 !== 0) {
      return num1 / num2;
    } else {
      return "Não pode dividir por zero!";

    }
  }

}
const valor = 1000;

function calcule_imposto(valor) {
  if (valor <= 1000) {
    return valor * 0.15
  }
  if (valor <= 20000 && valor > 1000) {
    return valor * 0.2
  }
  if (valor > 20000) {
    return valor * 0.25
  }

}

// ==================================================
// 4. ARRAYS E OBJETOS
// ==================================================

const frutas = ["maçã", "banana", "laranja", "morango"];
console.log(frutas[0]);
console.log(frutas.length);

frutas.push("uva");
console.log(frutas);

frutas.forEach(function (fruta) {
  if (fruta === "uva") {
    console.log("Fruta:", fruta);
    console.log("Achei a/o " + fruta + "!");
    console.log("O índice da fruta é: " + frutas.indexOf(fruta));
  }
});

const estoque = ["caderno", "lápis", "borracha", "caderno", "caneta"];
let produtoBuscado = "caderno";
console.log(estoque[0]);
console.log(estoque.length);

estoque.push("caderno");
estoque.push("régua");

console.log(estoque.length);
console.log(estoque);

const posicoes = [];

estoque.forEach(function (produto) {
  if (produto === produtoBuscado) {
    console.log(+ estoque.indexOf(produto) + " - " + produto);
    posicoes.push(produto);

  }
})
console.log(posicoes);


//OBJETO

const carro = {
  modelo: "Ferrari",
  cor: "Preto",
  ano: 2020
};

console.log(carro.modelo);
console.log(carro.cor);


//1.animal

const animal = {
  nome: "Thor",
  especie: "Cachorro"
};

console.log(animal.nome);

//2.livro

const livro = {
  titulo: "O Pequeno Príncipe",
  autor: "Antoine de Saint-Exupéry",
  paginas: 96
};

console.log(livro.titulo);
console.log(livro.paginas);

//3.cadastro de produto


const produto = {
  nome: "Caderno",
  preco: 15,
quantidade: 8
};

console.log(produto.nome);
console.log(produto.quantidade);

//4. Filme

const filme = {
  titulo: "The Batman",
  genero: "Ação",
  ano: 2022
};

console.log(filme.titulo);
console.log(filme.genero);
console.log(filme.ano);

//5. alunos

const aluno1 = {
  nome: "Leon",
  idade: "19",
  curso: "S.I"
};

const aluno2 = {
  nome: "Ada",
  idade: "17",
  curso: "Letras"
};

console.log(aluno1.nome);
console.log(aluno2.idade);
console.log(aluno1.curso);
console.log(aluno2.curso);

//6. propriedades

const cidade = {
nome: "Recife",
estado: "Pernambuco"
};
console.log(cidade.nome);

//7. celular

const celular = {
marca: "Samsung",
modelo: "Galaxy A55",
armazenamento: 128
};

console.log("Marca: " + celular.marca);
console.log("Modelo: " + celular.modelo);
console.log("Armazenamento: " + celular.armazenamento);

//8. disponibilidade do jogo

const jogo = {
titulo: "Minecraft",
plataforma: "PC",
disponivel: false
};

console.log(jogo.titulo);
console.log(jogo.disponivel);

//9. calcule

const pedido = {
item: "Suco",
precoUnitario: 6,
quantidade: 3
};

console.log(pedido.item);
console.log(pedido.precoUnitario * pedido.quantidade);

//10.matricula

const matricula = {
aluno: "Jason ",
curso: " T.I ",
turno: " Manhã."
};

console.log(matricula.aluno + "Está matriculado no curso de " + matricula.curso + "no turno da" + matricula.turno)