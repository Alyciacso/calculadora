function calcular() {

    let capital = Number(document.getElementById("capital").value);

    let taxa = Number(document.getElementById("taxa").value) / 100;

    let tempo = Number(document.getElementById("tempo").value);

    let juros = document.getElementById("juros").value;

    let resultado;
    let montante;

    if (juros == "simples") {

        resultado = capital * taxa * tempo;

        montante = capital + resultado;

        document.getElementById("resultado").innerHTML =
            "Capital Inicial: R$ " + capital +
            "<br>Juros: R$ " + resultado +
            "<br>Montante Final: R$ " + montante;

    } else {

        montante = capital * (1 + taxa) ** tempo;

        resultado = montante - capital;

        document.getElementById("resultado").innerHTML =
            "Capital Inicial: R$ " + capital +
            "<br>Juros: R$ " + resultado.toFixed(2) +
            "<br>Montante Final: R$ " + montante.toFixed(2);
    }
}

