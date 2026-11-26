const campoNome= document.getElementById("nome");
const campoMensagem= document.getElementById("mensagem");
const campoEnvio = document.getElementById("enviar");
const campoReset= document.getElementById("reset")

function mostrarMensagem() {
    const nome = campoNome.value;

    if(nome===""){
        campoMensagem.textContent = "Nome obrigatorio";
        campoMensagem.style.color="red";

    }else{
        campoMensagem.textContent=nome
        campoMensagem.style.color= "green"    
    }
}
function limparNome() {
    campoNome.value = "";
    campoMensagem.textContent = "";
}

campoReset.addEventListener("click", limparNome);
campoEnvio.addEventListener("click",mostrarMensagem)