// Função para verificar se um número é par ou ímpar

var numero = parseInt(prompt("Digite um número: "))

function verificar(n){
    if (n % 2 === 0){
        alert("O número " + n + " é par.")
    } else {
        alert("O número " + n + " é ímpar.")
    }
}
verificar(numero)