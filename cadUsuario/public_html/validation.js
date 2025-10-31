// validation.js — Validação de Campos
$(document).ready(function() {

    $("#formCadastro").on("submit", function(e) {
        e.preventDefault(); // Impede o envio do formulário enquanto valida

        let valido = true;
        let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Expressão regular para validar e-mail

        // Validação de campos vazios
        $("input").each(function() {
            if ($(this).val().trim() === "") {
                $(this).addClass("is-invalid"); // Adiciona borda vermelha
                valido = false;
            } else {
                $(this).removeClass("is-invalid");
            }
        });

        // Validação específica para o e-mail
        if (!emailRegex.test($("#email").val())) {
            $("#email").addClass("is-invalid");
            alert("E-mail inválido!");
            valido = false;
        }

        // Se tudo estiver válido
        if (valido) {
            alert("Cadastro realizado com sucesso!");
            this.reset(); // Limpa o formulário
        }
    });

});
