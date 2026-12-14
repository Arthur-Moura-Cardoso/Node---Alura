const readLine = require('readline')

const leitor = readLine.createInterface({
    input: process.stdin,
    output: process.stdout
})

console.log("Olá tudo bem? \nEssa é a calculadora AMC!\n")

main()

function main() {
    let primeiroNumero = perguntaNumero()

    let operacao = perguntarOperacao()
    
    let segundoNumero = perguntaNumero()

    let resultado = executarConta(operacao, primeiroNumero, segundoNumero)

    //console.log("Resultado foi: ", resultado)
}

function perguntaNumero() {
    leitor.question('Digite um número: ', (numero) => {

        let verificacao = verificacaoNumber(numero)

        while(verificacao == 'erro') {
            console.log("\nValor[] inválido, tente novamente!\n") 
            perguntaNumero()
            break;
        }

    })
    return numero;
}

function perguntarOperacao() {
    leitor.question('\nEscolha a operação: \n(1)Adição\n(2)Subtração\n(3)Multiplicação\n(4)Divisão\n', (operacaoInput) => {
        
        switch (operacaoInput) {
            case "1": operacaoInput = 'adicao'; break;
            case "2": operacaoInput = 'subtracao'; break;
            case "3": operacaoInput = 'multiplicacao'; break;
            case "4": operacaoInput = 'divisao'; break;
            default: operacaoInput = 'indefinido'; 
        }

        let verificacao = verificarcaoOperacao(operacaoInput)

        while(verificacao == 'erro') {
            console.log("\nOperação inválido, tente novamente!\n") 
            perguntarOperacao()
            break;
        }

    })
    return operacaoInput
}

function executarConta(operacao, primeiroNumero, segundoNumero) {
    let resultado

    if (operacao === 'adicao') {
        resultado = primeiroNumero + segundoNumero
    } else if (operacao === 'subtracao') {
        resultado = primeiroNumero - segundoNumero
    } else if (operacao === 'multiplicacao') {
        resultado = primeiroNumero * segundoNumero
    } else if (operacao === 'divisao') {
        resultado = primeiroNumero / segundoNumero
    }

    return resultado;
}

function verificarcaoOperacao(valor) {
    let valoresPossiveis = ['adicao', 'subtracao', 'multiplicacao', 'divisao']

    console.log(!valoresPossiveis.includes(valor))
    if(!valoresPossiveis.includes(valor)){
        return "erro";
    }else {
        return "ok";
    }
}

function verificacaoNumber(valor) {

    if(isNaN(parseFloat(valor))) {
        return "erro";
    }else {
        return "ok";
    }
}
