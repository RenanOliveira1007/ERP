const vendas = [
    {
        pedido: 1001,
        sku: "CAL-001",
        produto: "Calça Sawary Wide Leg",
        valor: 159.90,
        quantidade: 1,
        custo: 71.00
    },
    {
        pedido: 1002,
        sku: "BER-001",
        produto: "Bermuda Jeans Masculina",
        valor: 89.90,
        quantidade: 1,
        custo: 72.00
    },
    {
        pedido: 1003,
        sku: "CAL-002",
        produto: "Calça Jeans Flare",
        quantidade: 2,
        valor: 199.00,
        custo: 76.50
    }
];

function formatarMoeda(valor) {
    return `R$ ${valor.toFixed(2)}`;
}

function calcularTotal() {

    let total = 0;

    for (let venda of vendas) {
        total += venda.valor * venda.quantidade;
    }

    return total;

}

function calcularLucroTotal() {

    let lucroTotal = 0;

    for (let venda of vendas) {

        const lucroUnitario = venda.valor - venda.custo;
        const lucroRealDoPedido = lucroUnitario * venda.quantidade;

        lucroTotal += lucroRealDoPedido;
    }

    return lucroTotal;

}

function mostrarLucroTotal() {

    const lucroTotal = calcularLucroTotal();

    const cardLucroTotal =
        document.getElementById("lucro-total");

    cardLucroTotal.textContent =
        formatarMoeda(lucroTotal);

}

function calcularFaturamento() {

    const total = calcularTotal();

    const faturamento =
        document.getElementById("faturamento");

    faturamento.textContent =
        formatarMoeda(total);

}

function calcularQuantidadeVendas() {

    const quantidadeVendas =
        document.getElementById("quantidade-vendas");

    quantidadeVendas.textContent =
        vendas.length;

}

function calcularTicketMedio() {

    const total = calcularTotal();

    const ticketMedio =
        document.getElementById("ticket-medio");

    const media = total / vendas.length;

    ticketMedio.textContent =
        formatarMoeda(media);

}

function preencherTabela() {

    const tabela =
        document.getElementById("corpo-tabela");

    for (let venda of vendas) {

        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${venda.pedido}</td>
            <td>${venda.sku}</td>
            <td>${venda.produto}</td>
            <td>${venda.quantidade}</td>
            <td>${formatarMoeda(venda.valor)}</td>
        `;

        tabela.appendChild(linha);

    }

}

function calcularProdutoMaisVendido() {

    const contadorProdutos = {};

    for (let venda of vendas) {

        if (contadorProdutos[venda.produto]) {

            contadorProdutos[venda.produto] += venda.quantidade;

        } else {

            contadorProdutos[venda.produto] = venda.quantidade;

        }

    }

    let produtoMaisVendido = "";
    let maiorQuantidade = 0;

    for (let produto in contadorProdutos) {

        if (contadorProdutos[produto] > maiorQuantidade) {

            maiorQuantidade = contadorProdutos[produto];
            produtoMaisVendido = produto;

        }

    }

    const produtoCard =
        document.getElementById("produto-mais-vendido");

    produtoCard.textContent =
        `${produtoMaisVendido} (Vendas: ${maiorQuantidade} und)`;

}

function calcularProdutoMaisFaturou() {

    const faturamentoProdutos = {};

    for (let venda of vendas) {

        const faturamentoDoPedido =
            venda.valor * venda.quantidade;

        if (faturamentoProdutos[venda.produto]) {

            faturamentoProdutos[venda.produto] +=
                faturamentoDoPedido;

        } else {

            faturamentoProdutos[venda.produto] =
                faturamentoDoPedido;

        }

    }

    let produtoMaisFaturou = "";
    let maiorFaturamento = 0;

    for (let produto in faturamentoProdutos) {

        if (faturamentoProdutos[produto] > maiorFaturamento) {

            maiorFaturamento =
                faturamentoProdutos[produto];

            produtoMaisFaturou = produto;

        }

    }

    const cardFaturamento =
        document.getElementById("produto-mais-faturou");

    cardFaturamento.textContent =
        `${produtoMaisFaturou} - ${formatarMoeda(maiorFaturamento)}`;

}

function calcularProdutoMaisLucrativo() {

    const lucroProdutos = {};

    for (let venda of vendas) {

        const lucro =
            (venda.valor - venda.custo) * venda.quantidade;

        if (lucroProdutos[venda.produto]) {

            lucroProdutos[venda.produto] += lucro;

        } else {

            lucroProdutos[venda.produto] = lucro;

        }

    }

    let produtoMaisLucrativo = "";
    let maiorLucro = 0;

    for (let produto in lucroProdutos) {

        if (lucroProdutos[produto] > maiorLucro) {

            maiorLucro = lucroProdutos[produto];
            produtoMaisLucrativo = produto;

        }

    }

    const cardLucro =
        document.getElementById("produto-mais-lucrativo");

    cardLucro.textContent =
        `${produtoMaisLucrativo} - ${formatarMoeda(maiorLucro)}`;

}

function atualizarDashboard() {

    calcularFaturamento();
    calcularQuantidadeVendas();
    calcularTicketMedio();
    preencherTabela();
    calcularProdutoMaisVendido();
    calcularProdutoMaisFaturou();
    calcularProdutoMaisLucrativo();
    mostrarLucroTotal();

}

atualizarDashboard();