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

        const lucroUnitario =
            venda.valor - venda.custo;

        const lucroRealDoPedido =
            lucroUnitario * venda.quantidade;

        lucroTotal += lucroRealDoPedido;

    }

    return lucroTotal;

}