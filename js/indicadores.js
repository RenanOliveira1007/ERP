function gerarIndicadores() {

    return {

        faturamento: calcularTotal(),

        lucroTotal: calcularLucroTotal(),

        quantidadeVendas: vendas.length,

        ticketMedio:
            calcularTotal() / vendas.length

    };

}