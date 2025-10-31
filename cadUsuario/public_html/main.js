// main.js — Consumo da API ViaCEP
$(document).ready(function() {

    // Quando o campo de CEP perder o foco
    $('#cep').on('blur', function() {
        const cep = $(this).val().replace(/\D/g, ''); // Remove tudo que não for número

        // Verifica se o CEP tem 8 dígitos
        if (cep.length === 8) {
            // Faz a requisição à API ViaCEP
            $.getJSON(`https://viacep.com.br/ws/${cep}/json/`, function(dados) {
                
                // Se não houver erro no retorno
                if (!("erro" in dados)) {
                    $("#rua").val(dados.logradouro);
                    $("#bairro").val(dados.bairro);
                    $("#cidade").val(dados.localidade);
                    $("#estado").val(dados.uf);
                } else {
                    alert("CEP não encontrado!");
                }
            });
        } else {
            alert("CEP inválido!");
        }
    });
});
