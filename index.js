const Livro = require('./models/Livro.js')
const Usuario = require('./models/Usuario.js')
const Biblioteca = require('./models/Biblioteca.js')

const biblioteca = new Biblioteca()

const livro1 = new Livro("Clean Code", "Robert C. Martin", 2008)
const livro2 = new Livro("Entendendo Algoritmos", "Aditya Bhargava", 2017)

biblioteca.adicionarLivro(livro1)
biblioteca.adicionarLivro(livro2)

const usuario1 = new Usuario("Luciano")
biblioteca.cadastrarUsuario(usuario1)

console.log("\n Livros disponíveis:")
console.log(biblioteca.listarLivrosDisponiveis())

console.log("\n Luciano pega Clean Code:")
usuario1.pegarLivro(livro1)

console.log("\n Livros disponíveis após empréstimo:")
console.log(biblioteca.listarLivrosDisponiveis())

console.log("\n Livros com Luciano:")
console.log(usuario1.listarLivros())

console.log("\n Luciano devolve Clean Code:")
usuario1.devolverLivro(livro1)

console.log("\n Livros disponíveis após devolução:")
console.log(biblioteca.listarLivrosDisponiveis())