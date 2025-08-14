class heroi {
    constructor(nome, idade, tipo, ataque) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
        this.ataque = ataque;
    }

    atacar() {
        console.log(`O ${this.tipo} ${this.nome} atacou usando ${this.ataque}.`)
    }
}

let heroiMago = new heroi ("Dumbledore", 115, "Mago", "magia")
let heroiGuerreiro = new heroi ("Conan", 30, "Guerreiro", "espada")
let heroiMonge = new heroi ("Aang", 25, "Monge", "artes marciais")
let heroiNinja = new heroi ("Itachi", 21, "Ninja", "shuriken")

heroiMago.atacar()
heroiGuerreiro.atacar()
heroiMonge.atacar()
heroiNinja.atacar()