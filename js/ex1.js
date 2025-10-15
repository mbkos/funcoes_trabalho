//Crie um script em que o usuário digitará a nota da prova, a nota do trabalho e a nota da lista de exercícios e apresente se ele foi aprovado, reprovado ou exame. A média para aprovação é 7. Caso a media fique entre 4 e 6.9 ele está de exame. Caso contrário está reprovado. Utilize funções com parâmetros e com retorno. Para o calculo da média ponderada considere: 70% para prova; 20% para trabalho e 10% para lista de exercícios.

var prova, trabalho, lista

prova = parseFloat(prompt("Digite a nota da prova: "))
trabalho = parseFloat(prompt("Digite a nota do trabalho: "))
lista = parseFloat(prompt("Digite a nota da lista de exercícios: "))   

function calcularMedia(p, t, l){
    var media = (p * 0.7) + (t * 0.2) + (l * 0.1)
    return media
}
var media = calcularMedia(prova, trabalho, lista)

function aprovação(m){
    if (m >=7){
        alert("Aprovado com média: " + m)
    } else if (m <= 6.9 && m >=4){
        alert("Exame com média: " + m)
    } else {
        alert("Reprovado com média: " + m)
    }
}
aprovação(media)