
class Biblioteca {
    #livros
    #usuarios

    constructor() {
        this.#livros = []
        this.#usuarios = []
    }

    adicionarLivro(livro) {
        this.#livros.push(livro)
        console.log(`📚 Livro "${livro.getTitulo()}" adicionado.`)
    }

    cadastrarUsuario(usuario) {
        this.#usuarios.push(usuario)
        console.log(`👤 Usuário "${usuario.getNome()}" cadastrado.`)
    }

    listarLivrosDisponiveis() {
        return this.#livros
            .filter(livro => livro.estaDisponivel())
            .map(livro => livro.getTitulo())
    }

    listarTodosLivros() {
        return this.#livros.map(livro => livro.getTitulo())
    }

    listarUsuarios() {
        return this.#usuarios.map(usuario => usuario.getNome())
    }
}

module.exports = Biblioteca