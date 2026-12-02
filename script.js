/*Calculadora de descontos*/

function calcularDesconto() {
   
    let preco = Number(prompt("Informe o preço do produto: R$"));
    let desconto = Number(prompt("Informe o percentual de desconto: %"));

    let valorEconomizado = preco * (desconto / 100);
    let precoFinal = preco - valorEconomizado;

    alert("Valor original do produto: R$" + preco);
    alert("O percentual de desconto: "  + desconto);
    alert("Valor economizado: R$" + valorEconomizado);
    alert("Preço final do produto: R$" + precoFinal);
}


/*Calculadora de parcelas*/

function calcularParcelas() {
   
    let valor_compra = parseFloat(prompt("Informe o valor total da compra: R$"));
    let quant_parcelas = parseInt(prompt("Informe a quantidade de parcelas:"));

    while (quant_parcelas <=0 || isNaN(quant_parcelas)){
       alert("Quantidade de parcelas inválida! Informe um valor válido") 

       quant_parcelas = parseInt(prompt("Informe a quantidade de parcelas:"));
}

    let valor_parcela = valor_compra / quant_parcelas;

    alert("Valor total da compra: R$" + valor_compra.toFixed(2));
    alert("Quantidade de parcelas: "  + quant_parcelas);
    alert("Valor de cada parcela: R$" + valor_parcela.toFixed(2));
  
}

/*Simulador de investimento*/

function simularInvestimento() {
   
    let val_init_invest = parseFloat(prompt("Informe o valor inicial do investimento: R$"));
    let val_aporte = parseFloat(prompt("Informe o valor do aporte mensal:"));
    let val_taxa = parseFloat(prompt("Informe o valor da taxa mensal (%):"));
    let quant_meses = parseInt(prompt("Informe a quantidade de meses para o investimento:"));
    
    let saldo = val_init_invest;
    let total_investido = val_init_invest;
    
    for (let mes = 1; mes <= quant_meses; mes++){
       
       saldo = saldo + (saldo * val_taxa / 100);

       saldo = saldo + val_aporte;

       total_investido = total_investido + val_aporte;

    } 

    let rendimento = saldo - total_investido;

    alert("Saldo final: R$" + saldo.toFixed(2));
    alert("Valor do total investido: R$" + total_investido.toFixed(2));
    alert("Valor do rendimento obtido: R$" + rendimento.toFixed(2));
  
}

/*Divisor de despesas*/

function dividirDespesas() {

    let val_despesa = 0;
    let total_despesas = 0;
    let total_pessoas = 0;
    let valor_dividido = 0;

    do {
        val_despesa = parseFloat(prompt("Informe o valor da despesa: R$"));

        if (val_despesa > 0) {
            total_despesas = total_despesas + val_despesa;
        }

    } while (val_despesa != 0);

    total_pessoas = parseInt(prompt("Informe a quantidade de pessoas: "));

    valor_dividido = total_despesas / total_pessoas;

    alert("Total das despesas: R$ " + total_despesas.toFixed(2));
    alert("Quantidade de pessoas: " + total_pessoas);
    alert("Valor pago por pessoa: R$ " + valor_dividido.toFixed(2));

}

