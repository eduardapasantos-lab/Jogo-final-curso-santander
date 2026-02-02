// Definindo a classe genérica do Herói
class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    // Método para realizar o ataque
    atacar() {
        let ataque;

        // Estrutura de decisão para definir o tipo de ataque
        switch (this.tipo.toLowerCase()) {
            case 'mago':
            case 'bruxo':
                ataque = 'magia';
                break;
            case 'guerreiro':
                ataque = 'espada';
                break;
            case 'monge':
                ataque = 'artes marciais';
                break;
            case 'ninja':
                ataque = 'shuriken';
                break;
            default:
                ataque = 'um ataque comum';
        }

        // Exibindo a mensagem de saída formatada
        console.log(`o ${this.tipo} atacou usando ${ataque}`);
    }
}

// Criando o objeto com o exemplo solicitado
const meuHeroi = new Heroi("Geralt", 100, "bruxo");

// Chamando o método de ataque
meuHeroi.atacar();