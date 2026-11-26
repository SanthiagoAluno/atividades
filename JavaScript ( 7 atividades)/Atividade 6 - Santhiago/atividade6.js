const caixa = document.getElementById("caixa");
const textoStatus = document.getElementById("status");

const botaoAzul = document.getElementById("azul");
const botaoVerde = document.getElementById("verde");
const botaoVermelho = document.getElementById("vermelho");
const botaoRestaurar = document.getElementById("restaurar");

function mudarParaAzul() {
    caixa.style.backgroundColor = "blue";
    textoStatus.textContent = "Cor selecionada: Azul";
}

function mudarParaVerde() {
    caixa.style.backgroundColor = "green";
    textoStatus.textContent = "Cor selecionada: Verde";
}

function mudarParaVermelho() {
    caixa.style.backgroundColor = "red";
    textoStatus.textContent = "Cor selecionada: Vermelho";
}
function restaurarPadrao() {
    caixa.style.backgroundColor = "gray";
    textoStatus.textContent = "Cor selecionada: Nenhuma";
}

botaoAzul.addEventListener("click", mudarParaAzul);
botaoVerde.addEventListener("click", mudarParaVerde);
botaoVermelho.addEventListener("click", mudarParaVermelho);
botaoRestaurar.addEventListener("click", restaurarPadrao);