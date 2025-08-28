function Calcular() {
    const lucro = parseFloat(document.getElementById("venda").value);
    const formaDePagamento = document.getElementById("pagamento").value;
    let calcular = lucro;

    if (formaDePagamento === "avista") {
        calcular = lucro * 95/100;
    }
    let pergunta = confirm(`Deseja vender seu produto por ${calcular.toFixed(2)} reais?`);

    if (pergunta) {
        document.getElementById("resultado_venda").innerText = `${calcular.toFixed(2)}R$`;
        alert("Venda realizada com sucesso");
    } else {
        alert("Nada vendido");
    }
}