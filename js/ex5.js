/*Crie um script para gerenciamento simples de um carrinho

função para adicionar um produto (nome e preço) a um array (lida pelo usuário);
função que receba o array de produtos e retorne o total do carrinho, o imposto (10% sobre total) e o total com imposto;
função que exiba a lista de itens, subtotal, imposto e total. Use parâmetros e retornos nas funções conforme adequado.*/

var carrinho=[], precos=[]
var produto, valor

function adicionar(p, v){
    if(p!=null && p!="" && v!= null && v>0){
        carrinho.push(p + " R$" + v)
        precos.push(v)
    }
}

function calculos(v){
    var tcarrinho = 0, imposto, timposto

    for(var valor of v){
        tcarrinho += parseFloat(valor)
    }
    imposto = tcarrinho * 0.1
    timposto = tcarrinho + imposto

    return {tcarrinho, imposto, timposto}
}

function exibir(){
    for(var nome of carrinho){
        document.write("<p>"+nome+"<p>")
    }
    document.write("<p>Total da compra R$" + calculos(precos).tcarrinho + "<p>")
    document.write("<p>Valor imposto R$" + calculos(precos).imposto + "<p>")
    document.write("<p>Total com imposto R$" + calculos(precos).timposto + "<p>")
}

do{
    produto = prompt("Digite o nome do produto")
    if(produto!= null && produto!=""){
        valor = parseFloat(prompt("Digite o valor do produto"))
        adicionar(produto, valor)
    }
    else break
}while(produto!=null && valor!= null)

exibir()





