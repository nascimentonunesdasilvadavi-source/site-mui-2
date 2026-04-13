function mostrarMensagem() {
    let msg = document.getElementById("mensagem");
    document.getElementById("musica").play();
    msg.innerText = "Eu te amo ❤️";
    msg.classList.add("mostrar");
    function abrirCarta() {
    let envelope = document.querySelector(".envelope");
    envelope.classList.toggle("aberto");
}
}