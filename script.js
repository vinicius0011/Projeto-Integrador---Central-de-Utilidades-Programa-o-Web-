
// calculadora de descontos

const formDesconto = document.getElementById("formDesconto");
const resultadoDesconto = document.getElementById("resultadoDesconto");

// calculadora de parcelas

const formParcelas = document.getElementById("formParcelas");
const resultadoParcelas = document.getElementById("resultadoParcelas");

// calculadora de simulador de investimentos

const formInvestimento = document.getElementById("formInvestimento");
const resultadoInvestimento = document.getElementById("resultadoInvestimento");

// calculadora de divisor de despeas

const formDespesa = document.getElementById("formDespesa");
const listaDespesas = document.getElementById("listaDespesas");
const resultadoDespesas = document.getElementById("resultadoDespesas");
const pessoas = document.getElementById("pessoas");



// 1. Calculadora de Descontos


formDesconto.addEventListener("submit", function(event) {

    event.preventDefault();

    let preco = Number(document.getElementById("preco").value);

    let desconto = Number(document.getElementById("desconto").value);

    // Validação dos dados

    if (!Number.isFinite(preco) || !Number.isFinite(desconto) ||
        preco <= 0 || desconto < 0 || desconto > 100) {

        resultadoDesconto.textContent = "Informe valores válidos para realizar o cálculo.";

        return;
    }

    // Cálculos

    let valorEconomizado = preco * (desconto / 100);

    let precoFinal = preco - valorEconomizado;

    // Apresentação dos resultados

    resultadoDesconto.textContent =
        "Valor original: R$ " + preco.toFixed(2) +
        "\nPercentual de desconto: " + desconto + "%" +
        "\nValor economizado: R$ " + valorEconomizado.toFixed(2) +
        "\nPreço final: R$ " + precoFinal.toFixed(2);

});

// 2.Calculadora de Parcelas


formParcelas.addEventListener("submit", function(event) {

    event.preventDefault();

    let valor_compra = Number(document.getElementById("valorCompra").value);

    let quant_parcelas = Number(document.getElementById("quantParcelas").value);

    // Validando os dados

    if (!Number.isFinite(valor_compra) ||
        valor_compra <= 0 ||
        quant_parcelas <= 0 ||
        !Number.isInteger(quant_parcelas)) {

        resultadoParcelas.textContent = "Informe valores válidos para realizar o cálculo.";

        return;
    }

    // Cálculo

    let valor_parcela = valor_compra / quant_parcelas;

    // Mostrando os resultados

    resultadoParcelas.textContent =
        "Valor total da compra: R$ " + valor_compra.toFixed(2) +
        "\nQuantidade de parcelas: " + quant_parcelas +
        "\nValor de cada parcela: R$ " + valor_parcela.toFixed(2);

});

// 3. Calculadora de simular de investimentos

formInvestimento.addEventListener("submit", function(event) {

    event.preventDefault();

    let val_init_invest = Number(document.getElementById("valorInicial").value);

    let val_aporte = Number(document.getElementById("aporte").value);

    let val_taxa = Number(document.getElementById("taxa").value);

    let quant_meses = Number(document.getElementById("meses").value);

    // Validando os dados

    if (!Number.isFinite(val_init_invest) || !Number.isFinite(val_aporte) || !Number.isFinite(val_taxa) ||
        !Number.isInteger(quant_meses) || val_init_invest < 0 || val_aporte < 0 || val_taxa < 0 ||
        quant_meses <= 0) {

        resultadoInvestimento.textContent = "Informe valores válidos para realizar a simulação.";

        return;
    }

    // Inicialização das variáveis

    let saldo = val_init_invest;

    let total_investido = val_init_invest;

    // Cálculo da evolução do investimento

    for (let mes = 1; mes <= quant_meses; mes++) {

        saldo = saldo + (saldo * val_taxa / 100);

        saldo = saldo + val_aporte;

        total_investido = total_investido + val_aporte;

    }

    // Cálculo do rendimento

    let rendimento = saldo - total_investido;

    // Apresentação resultados

    resultadoInvestimento.textContent =
        "Saldo final: R$ " + saldo.toFixed(2) +
        "\nTotal investido: R$ " + total_investido.toFixed(2) +
        "\nRendimento obtido: R$ " + rendimento.toFixed(2);

});


// 4. Calculadora de divisor de despesasa

let despesas = [];


// Cadastrar Despesas

formDespesa.addEventListener("submit", function(event) {

    event.preventDefault();

    let descricao = document.getElementById("descricao").value.trim();

    let valor = Number(document.getElementById("valorDespesa").value);

    // Validação dos dados

    if (descricao === "" || !Number.isFinite(valor) || valor <= 0) {

        resultadoDespesas.textContent = "Informe uma descrição e um valor válido.";

        return;
    }

    // Criando objeto da despesa

    let despesa = {
        descricao: descricao,
        valor: valor
    };

    // Adicionando objeto ao array

    despesas.push(despesa);

    // Atualizando a lista e os valores

    apresentarDespesas();

    // Limpando os campos do formulário

    formDespesa.reset();

});


// Mlstrar despesas cadastradas 


function apresentarDespesas() {

    // Limpando a lista antes de atualizar

    listaDespesas.innerHTML = "";

    for (let i = 0; i < despesas.length; i++) {

        // Criando elemento da lista

        let item = document.createElement("li");

        let texto = document.createElement("span");

        texto.textContent = despesas[i].descricao +
            " - R$ " + despesas[i].valor.toFixed(2);

        // Criando botão remover

        let botaoRemover = document.createElement("button");

        botaoRemover.textContent = "Remover";

        botaoRemover.type = "button";

        // Evento para remover despesa

        botaoRemover.addEventListener("click", function() {

            despesas.splice(i, 1);

            apresentarDespesas();

        });

        // Adicionando elementos à lista

        item.appendChild(texto);

        item.appendChild(botaoRemover);

        listaDespesas.appendChild(item);

    }

    // Atualizando os totais

    calcularTotalDespesas();

}


// Calcular despesas total

function calcularTotalDespesas() {

    let total_despesas = 0;

    // Percorrendo o array para somar as despesas

    for (let i = 0; i < despesas.length; i++) {

        total_despesas = total_despesas + despesas[i].valor;

    }

    // quantidade de pessoas

    let total_pessoas = Number(pessoas.value);

    let valor_dividido = 0;

    // verificando a quantidade de pessoas

    if (total_pessoas > 0 && Number.isInteger(total_pessoas)) {

        valor_dividido = total_despesas / total_pessoas;

    }

    // mostrando os resultados

    resultadoDespesas.textContent =
        "Total das despesas: R$ " + total_despesas.toFixed(2) +
        "\nQuantidade de pessoas: " + total_pessoas +
        "\nValor pago por cada pessoa: R$ " + valor_dividido.toFixed(2);

}


// atualiza os cálculos quando mudar as pesoas

pessoas.addEventListener("input", function() {

    calcularTotalDespesas();

});



//  Botão Apagar - Calculadora de Descontos

formDesconto.addEventListener("reset", function() {

    resultadoDesconto.textContent = "";

});


// Botão Apagar - Calculadora de Parcelas

formParcelas.addEventListener("reset", function() {

    resultadoParcelas.textContent = "";

});


// Botão Apagar - Simulador de Investimento

formInvestimento.addEventListener("reset", function() {

    resultadoInvestimento.textContent = "";

});
