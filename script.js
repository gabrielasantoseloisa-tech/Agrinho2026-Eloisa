document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("agroForm");
    const mensagemSucesso = document.getElementById("mensagemSucesso");

    form.addEventListener("submit", function(event) {
        // Impede a página de recarregar
        event.preventDefault();

        // Pega os valores digitados (pronto para enviar para um servidor no futuro)
        const nome = document.getElementById("nome").value;
        const email = document.getElementById("email").value;

        console.log(`Novo cadastro: Nome: ${nome}, E-mail: ${email}`);

        // Mostra a mensagem de sucesso
        mensagemSucesso.classList.remove("hidden");

        // Limpa o formulário
        form.reset();

        // Esconde a mensagem de sucesso depois de 4 segundos
        setTimeout(() => {
            mensagemSucesso.classList.add("hidden");
        }, 4000);
    });
});