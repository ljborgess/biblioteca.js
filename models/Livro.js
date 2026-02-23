


class Livro {
    #titulo
    #autor
    #ano
    #disponivel

    constructor(titulo, autor, ano) {
        this.#titulo = titulo
        this.#autor = autor
        this.#ano = ano
        this.#disponivel = true
    }

    emprestar() {
        if (this.#disponivel) {
            this.#disponivel = false
            console.log(` "${this.#titulo}" foi emprestado.`)
        } else {
            console.log(`"${this.#titulo}" já está emprestado.`)
        }
    }

    devolver() {
        if (!this.#disponivel) {
            this.#disponivel = true
            console.log(` "${this.#titulo}" foi devolvido.`)
        } else {
            console.log(` "${this.#titulo}" já está disponível.`)
        }
    }

    estaDisponivel() {
        return this.#disponivel
    }

    getTitulo() {
        return this.#titulo
    }

    getAutor() {
        return this.#autor
    }

    getAno() {
        return this.#ano
    }
}

module.exports = Livro