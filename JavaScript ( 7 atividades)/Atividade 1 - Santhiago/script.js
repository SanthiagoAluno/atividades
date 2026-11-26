const titulo = document.getElementById("titulo");
const botao = document.getElementById("botao");

function alterarTitulo(){
    titulo.textContent = "Título mundou";
}

botao.addEventListener("click",alterarTitulo);