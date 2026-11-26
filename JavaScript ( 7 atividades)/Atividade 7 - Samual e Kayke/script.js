
const status = document.getElementById("status");
const indicador = document.getElementById("indicador");

const botaoLigar = document.getElementById("ligar");
const botaoDesligar = document.getElementById("desligar");
const botaoAlternar = document.getElementById("alternar");

let maquinaLigada = false;



function ligarMaquina() {
    maquinaLigada = true;

    indicador.style.backgroundColor = "green";
    status.textContent = "MÁQUINA LIGADA";
}



function desligarMaquina() {
    maquinaLigada = false;

    indicador.style.backgroundColor = "red";
    status.textContent = "MÁQUINA DESLIGADA";
}



function alternarMaquina() {

    if (maquinaLigada) {
        desligarMaquina();
    } else {
        ligarMaquina();
    }

}



botaoLigar.addEventListener("click", ligarMaquina);

botaoDesligar.addEventListener("click", desligarMaquina);

botaoAlternar.addEventListener("click", alternarMaquina);
