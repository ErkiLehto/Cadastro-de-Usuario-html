// Quando o campo CEP perder o foco (sair do campo)
document.getElementById("cep").addEventListener("blur", function () {
    let cep = this.value.replace(/\D/g, ''); // Remove caracteres não numéricos

    if (cep.length !== 8) {
        alert("CEP inválido! Digite 8 números.");
        return;
    }

    let url = `https://viacep.com.br/ws/${cep}/json/`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error("Erro ao buscar CEP.");
            }
            return response.json();
        })
        .then(dados => {
            if (dados.erro) {
                alert("CEP não encontrado!");
                return;
            }

            // Preenche os campos do formulário
            document.getElementById("rua").value = dados.logradouro || "";
            document.getElementById("bairro").value = dados.bairro || "";
            document.getElementById("cidade").value = dados.localidade || "";
            document.getElementById("estado").value = dados.uf || "";
        })
        .catch(error => {
            console.error("Erro:", error);
            alert("Não foi possível buscar o CEP.");
        });
});
