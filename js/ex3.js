//Faça um script que realize a conversão de Graus Celsius para Fahrenheit.

var celsius = parseFloat(prompt("Digite a temperatura em graus Celsius:"))

function conversao(c){
    var fahrenheit = (c * 1.8) + 32
    alert("A temperatura em graus Fahrenheit é: " + fahrenheit)
}
conversao(celsius)