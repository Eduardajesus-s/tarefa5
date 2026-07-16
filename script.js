const visor = document.getElementById("visor");

function adicionarValor(caractere) {
    if (caractere === "=") {
        calcular();
    } else {
        visor.value += caractere;
    }
}

function limparVisor() {
    visor.value = "";
}

function calcular() {
    try {
        visor.value = eval(visor.value);
    } catch (erro) {
        visor.value = "Erro";
    }
}