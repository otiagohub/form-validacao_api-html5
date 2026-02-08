'use strict';

// Seleção dos elementos
const formulario = document.querySelector("form");
const nome = formulario.querySelector("#nome");
const email = formulario.querySelector("#email");
const senha = formulario.querySelector("#senha");
const mensagemSucesso = formulario.querySelector("#sucesso");
const botaoCriar = formulario.querySelector("#criar");

// Funções de Validação
function validarNome() {
    // Se não houver um valor digitado no campo nome...
    if(nome.validity.valueMissing){
        // então, defina uma mensagem de validação personalizada
        nome.setCustomValidity("Por favor, informe seu nome completo.");
    } else {
        // senão, defina vazio para a função de validação personalizada
        nome.setCustomValidity("");
    }
}

function validarEmail() {
    if(email.validity.valueMissing){
        email.setCustomValidity("Por favor, informe seu e-mail de contato.");
    } else if(email.validity.typeMismatch){
        email.setCustomValidity("Verifique se o e-mail está correto contendo @ e domínio.");
    } else {
        email.setCustomValidity("");
    }
}

function validarSenha() {
    if(senha.validity.valueMissing){
        senha.setCustomValidity("Por favor, crie uma senha para seu cadastro.");
    } else if(senha.validity.tooShort){
        senha.setCustomValidity("Atenção: a senha deve ter pelo menos 6 caracteres");
    } else {
        senha.setCustomValidity("");
    }
}

// Eventos para cada campo em que, ao digitar, chama a função correspondente
nome.addEventListener("input", validarNome);
email.addEventListener("input", validarEmail);
senha.addEventListener("input", validarSenha);


// Envio do formulário (simulação)
formulario.addEventListener("submit", function(event){
    // Reexecutamos as funções de validação no momento do envio do formulário
    validarNome();
    validarEmail();
    validarSenha();

    // Previnir/Evitar o envio/redirecionamento do formulário
    event.preventDefault();

    // Se o formulário após as validações for inválido e mostrar as mensagens de erro
    if(!formulario.checkValidity()){
        formulario.reportValidity();
        return;
    }

    // Removendo o hidden do elemento (portanto, tornando-o visível)
    mensagemSucesso.hidden = false;

    // Adicionando o disabled ao botão
    botaoCriar.disabled = true;

    formulario.reset();
});
