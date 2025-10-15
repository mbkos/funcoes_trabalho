//Crie uma função que leia um número inteiro N digitado pelo usuário e outra função que calcule e exiba os N primeiros termos da sequência de Fibonacci.

var n = parseInt(prompt("Digite um número: "))
var t=[]
t[0]=0
t[1]=1
function sequencia(N){
    for(i=2; i<=N; i++){
        t[i]= t[(i-1)] + t[(i-2)]
    }
    alert("Os " + n + " primeiros termos da sequência de Fibonacci são:\n" + t)
}
sequencia(n)