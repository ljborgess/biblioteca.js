class Usuario {
    #nome
    #livrosEmprestados

    constructor(nome) {
        this.#nome = nome
        this.#livrosEmprestados = []
    }

    pegarLivro(livro) {
        if (livro.estaDisponivel()) {
            livro.emprestar()
            this.#livrosEmprestados.push(livro)
            console.log(` ${this.#nome} pegou "${livro.getTitulo()}".`)
        } else {
            console.log(" Livro indisponível.")
        }
    }

    devolverLivro(livro) {
        const possuiLivro = this.#livrosEmprestados.includes(livro)

        if (possuiLivro) {
            livro.devolver()
            this.#livrosEmprestados = this.#livrosEmprestados.filter(l => l !== livro)
            console.log(` ${this.#nome} devolveu "${livro.getTitulo()}".`)
        } else {
            console.log(` ${this.#nome} não possui esse livro.`)
        }
    }

    listarLivros() {
        return this.#livrosEmprestados.map(l => l.getTitulo())
    }

    getNome() {
        return this.#nome
    }
}

module.exports = Usuario