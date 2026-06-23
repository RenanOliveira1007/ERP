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
