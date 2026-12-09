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

console.log(matricula.aluno + "Está matriculado no curso de " + matricula.curso + "no turno da" + matricula.turno);