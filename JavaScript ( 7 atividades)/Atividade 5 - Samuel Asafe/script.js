let contador= 0;

const numero=document.getElementById("numero");
const botaoAdicionar = document.getElementById("adicionar");
const botaoZerar = document.getElementById("zerar");

botaoAdicionar.addEventListener("click",function(){
    contador++;
    numero.textContent=contador;
});

botaoZerar.addEventListener("click", function(){
    contador = 0;
    numero.textContent = contador;

});

