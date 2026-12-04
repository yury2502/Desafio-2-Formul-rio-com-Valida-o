
const formulario = document.getElementById("formulario");

const nome = document.getElementById("nome");
const nascimento = document.getElementById("nascimento");
const cpf = document.getElementById("cpf");
const sexo = document.getElementById("sexo");
const email = document.getElementById("email");
const telefone = document.getElementById("telefone");
const aceitado = document.getElementById("aceitado");

// Mostrar mensagem de erro
function mostrarErro(campo, mensagem) {
    const elemento = document.getElementById(campo + "-erro");

    elemento.textContent = mensagem;

    const campoPai = document.getElementById(campo);

    if (campoPai) {
        campoPai.closest(".campo")?.classList.add("erro");
    }
}

// Limpar mensagem de erro
function limparErro(campo) {
    const elemento = document.getElementById(campo + "-erro");

    elemento.textContent = "";

    const campoPai = document.getElementById(campo);

    if (campoPai) {
        campoPai.closest(".campo")?.classList.remove("erro");
    }
}

// Verificar CPF
function cpfValido(valor) {
    const numero = valor.replace(/\D/g, "");

    if (numero.length !== 11 || /^(\d)\1{10}$/.test(numero)) {
        return false;
    }

    let soma = 0;

    for (let i = 0; i < 9; i++) {
        soma += Number(numero[i]) * (10 - i);
    }

    let digito1 = (soma * 10) % 11;

    if (digito1 === 10) digito1 = 0;

    if (digito1 !== Number(numero[9])) {
        return false;
    }

    soma = 0;

    for (let i = 0; i < 10; i++) {
        soma += Number(numero[i]) * (11 - i);
    }

    let digito2 = (soma * 10) % 11;

    if (digito2 === 10) digito2 = 0;

    return digito2 === Number(numero[10]);
}

// Validar formulário
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    let formularioValido = true;

    // NOME
    limparErro("nome");

    const nomeCompleto = nome.value.trim();

    if (nomeCompleto.length < 3 ||
        nomeCompleto.split(/\s+/).length < 2) {

        mostrarErro("nome", "Digite seu nome completo.");
        formularioValido = false;
    }

    // DATA DE NASCIMENTO
    limparErro("nascimento");

    if (!nascimento.value) {
        mostrarErro("nascimento", "Informe sua data de nascimento.");
        formularioValido = false;

    } else if (new Date(nascimento.value + "T00:00:00") > new Date()) {
        mostrarErro("nascimento", "A data não pode ser futura.");
        formularioValido = false;
    }

    // CPF
    limparErro("cpf");

    if (!cpfValido(cpf.value)) {
        mostrarErro("cpf", "Digite um CPF válido.");
        formularioValido = false;
    }

    // SEXO
    limparErro("sexo");

    if (!sexo.value) {
        mostrarErro("sexo", "Selecione uma opção.");
        formularioValido = false;
    }

    // E-MAIL
    limparErro("email");

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());

    if (!emailValido) {
        mostrarErro("email", "Insira um e-mail válido.");
        formularioValido = false;
    }

    // TELEFONE
    limparErro("telefone");

    const numeroTelefone = telefone.value.replace(/\D/g, "");

    if (numeroTelefone.length !== 11 && numeroTelefone.length !== 10) {
        mostrarErro("telefone", "Insira um número de telefone válido.");
        formularioValido = false;
    } else if (!/^[1-9]{2}9?\d{8}$/.test(numeroTelefone)) {
        mostrarErro("telefone", "Confira o DDD e o número informado.");
        formularioValido = false;
    }

    // TERMOS
    document.getElementById("termos-erro").textContent = "";

    if (!aceitado.checked) {
        document.getElementById("termos-erro").textContent =
            "Você precisa aceitar os termos e condições.";

        formularioValido = false;
    }

    // RESULTADO
    if (formularioValido) {
        alert("Inscrição realizada com sucesso!");

        formulario.reset();
    }

});

// LIMPAR ERROS AO DIGITAR
["nome", "nascimento", "cpf", "sexo", "email", "telefone"].forEach(function(id) {

    const campo = document.getElementById(id);

    campo.addEventListener("input", function() {
        limparErro(id);
    });

    campo.addEventListener("change", function() {
        limparErro(id);
    });

});

// MÁSCARA DO CPF
cpf.addEventListener("input", function() {

    let valor = cpf.value.replace(/\D/g, "").slice(0, 11);

    valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
    valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
    valor = valor.replace(/(\d{3})(\d{1,2})$/, "$1-$2");

    cpf.value = valor;

});

// MÁSCARA DO TELEFONE
telefone.addEventListener("input", function() {

    let valor = telefone.value.replace(/\D/g, "").slice(0, 11);

    if (valor.length > 10) {
        valor = valor.replace(/^(\d{2})(\d{5})(\d{1,4}).*/, "($1) $2-$3");
    } else if (valor.length > 6) {
        valor = valor.replace(/^(\d{2})(\d{4})(\d{1,4}).*/, "($1) $2-$3");
    } else if (valor.length > 2) {
        valor = valor.replace(/^(\d{2})(\d+)/, "($1) $2");
    }

    telefone.value = valor;

});
