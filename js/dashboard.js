function mostrarLucroTotal() {

    const lucroTotal = calcularLucroTotal();

    const cardLucroTotal =
        document.getElementById("lucro-total");

    cardLucroTotal.textContent =
        formatarMoeda(lucroTotal);

}

function calcularFaturamento(){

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


