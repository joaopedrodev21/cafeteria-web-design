document.addEventListener('DOMContentLoaded', () => {
    inicializarMenuMobile();
    inicializarAnimacaoEntrada();
    inicializarFormularioContato();
    inicializarFormularioCadastro();
    inicializarMostrarSenha();
});

// 1. MENU MOBILE / DROPDOWN (Abre/fecha por classe e fecha ao clicar fora)
function inicializarMenuMobile() {
    const botaoMenu = document.querySelector('.menu-toggle');
    const listaMenu = document.querySelector('header nav ul');

    if (!botaoMenu || !listaMenu) return;

    // Alterna a visibilidade do menu ao clicar no botão
    botaoMenu.addEventListener('click', (evento) => {
        evento.stopPropagation();
        const aberto = listaMenu.classList.toggle('menu-aberto');
        botaoMenu.setAttribute('aria-expanded', aberto);
    });

    // Fecha o menu se o usuário clicar fora da área de navegação
    document.addEventListener('click', (evento) => {
        const clicouDentroDoMenu = listaMenu.contains(evento.target);
        const clicouNoBotao = botaoMenu.contains(evento.target);

        if (!clicouDentroDoMenu && !clicouNoBotao && listaMenu.classList.contains('menu-aberto')) {
            listaMenu.classList.remove('menu-aberto');
            botaoMenu.setAttribute('aria-expanded', 'false');
        }
    });
}

// 2. ANIMAÇÃO CSS ACIONADA POR JS (Adiciona @keyframes via classList)
function inicializarAnimacaoEntrada() {
    const blocos = document.querySelectorAll('main section, main article, .formulario-base');

    blocos.forEach((bloco, indice) => {
        // Aplica um pequeno atraso progressivo entre os blocos da página
        bloco.style.animationDelay = `${indice * 0.1}s`;
        bloco.classList.add('animacao-entrada');
    });
}

// FUNÇÕES AUXILIARES DE VALIDAÇÃO, MÁSCARA E SENHA
function mostrarErro(input, idSpanErro, mensagem) {
    const spanErro = document.getElementById(idSpanErro);
    input.classList.add('invalido');
    if (spanErro) {
        spanErro.textContent = mensagem;
    }
}

function limparErro(input, idSpanErro) {
    const spanErro = document.getElementById(idSpanErro);
    input.classList.remove('invalido');
    if (spanErro) {
        spanErro.textContent = '';
    }
}

// Exibe a div de sucesso na tela por 5 segundos sem usar alert()
let timerNotificacao;
function exibirMensagemSucesso(elemento, mensagem) {
    if (!elemento) return;

    clearTimeout(timerNotificacao);
    elemento.textContent = mensagem;
    elemento.style.display = '';
    elemento.classList.remove('oculto');

    timerNotificacao = setTimeout(() => {
        elemento.classList.add('oculto');
    }, 5000);
}

function ocultarMensagemSucesso(elemento) {
    if (!elemento) return;
    clearTimeout(timerNotificacao);
    elemento.classList.add('oculto');
}

// Formata automaticamente o telefone para (11) 99999-9999 enquanto digita
function aplicarMascaraTelefone(inputTelefone) {
    if (!inputTelefone) return;

    inputTelefone.addEventListener('input', (evento) => {
        let valor = evento.target.value.replace(/\D/g, '').slice(0, 11);

        if (valor.length > 6) {
            valor = `(${valor.slice(0, 2)}) ${valor.slice(2, 7)}-${valor.slice(7)}`;
        } else if (valor.length > 2) {
            valor = `(${valor.slice(0, 2)}) ${valor.slice(2)}`;
        } else if (valor.length > 0) {
            valor = `(${valor}`;
        }

        evento.target.value = valor;
    });
}

// Restaura os campos de senha para o estado oculto ao limpar ou enviar o formulário
function resetarCamposSenha() {
    const botoesOlho = document.querySelectorAll('.eye-toggle');

    botoesOlho.forEach((botao) => {
        const idInput = botao.getAttribute('data-target');
        const inputSenha = document.getElementById(idInput);
        const iconeAberto = botao.querySelector('.icon-eye-open');
        const iconeFechado = botao.querySelector('.icon-eye-closed');

        if (inputSenha) inputSenha.type = 'password';
        if (iconeAberto) iconeAberto.classList.remove('oculto');
        if (iconeFechado) iconeFechado.classList.add('oculto');
        botao.setAttribute('aria-label', 'Mostrar senha');
    });
}

// 3. FORMULÁRIO DE CONTATO (Submit com preventDefault, trim e validação)
function inicializarFormularioContato() {
    const formContato = document.getElementById('form-contato');
    if (!formContato) return;

    const inputNome = document.getElementById('nome');
    const inputEmail = document.getElementById('email');
    const inputTelefone = document.getElementById('telefone');
    const inputMensagem = document.getElementById('mensagem');
    const selectAssunto = document.getElementById('assunto');
    const boxSucesso = document.getElementById('mensagem-sucesso');

    aplicarMascaraTelefone(inputTelefone);

    formContato.addEventListener('submit', (evento) => {
        evento.preventDefault();
        let formularioValido = true;

        // Validação de Nome (mínimo 3 caracteres sem espaços extras)
        if (inputNome.value.trim().length < 3) {
            mostrarErro(inputNome, 'erro-nome', 'Digite seu nome completo (mínimo 3 caracteres).');
            formularioValido = false;
        } else {
            limparErro(inputNome, 'erro-nome');
        }

        // Validação de E-mail (presença de @ e domínio básico)
        const emailValor = inputEmail.value.trim();
        if (!emailValor.includes('@') || !emailValor.includes('.')) {
            mostrarErro(inputEmail, 'erro-email', 'Informe um e-mail válido contendo "@" e domínio.');
            formularioValido = false;
        } else {
            limparErro(inputEmail, 'erro-email');
        }

        // Validação de Telefone
        if (inputTelefone.value.trim().length < 15) {
            mostrarErro(inputTelefone, 'erro-telefone', 'Digite o telefone completo no formato (11) 99999-9999.');
            formularioValido = false;
        } else {
            limparErro(inputTelefone, 'erro-telefone');
        }

        // Validação de Mensagem
        if (inputMensagem.value.trim().length < 10) {
            mostrarErro(inputMensagem, 'erro-mensagem', 'A mensagem deve ter pelo menos 10 caracteres.');
            formularioValido = false;
        } else {
            limparErro(inputMensagem, 'erro-mensagem');
        }

        // Validação de Assunto
        if (selectAssunto.value === '') {
            selectAssunto.classList.add('invalido');
            formularioValido = false;
        } else {
            selectAssunto.classList.remove('invalido');
        }

        // Exibe mensagem de sucesso na tela
        if (formularioValido) {
            exibirMensagemSucesso(boxSucesso, 'Mensagem enviada com sucesso!');
            formContato.reset();
        } else {
            ocultarMensagemSucesso(boxSucesso);
        }
    });
}

// 4. FORMULÁRIO DE CADASTRO (Validação de senhas iguais + confirm no reset)
function inicializarFormularioCadastro() {
    const formCadastro = document.getElementById('form-cadastro');
    if (!formCadastro) return;

    const inputNome = document.getElementById('nome');
    const inputEmail = document.getElementById('email');
    const inputSenha = document.getElementById('senha');
    const inputConfirmarSenha = document.getElementById('confirmar-senha');
    const inputTelefone = document.getElementById('telefone');
    const boxSucesso = document.getElementById('mensagem-sucesso');

    aplicarMascaraTelefone(inputTelefone);

    // Interação de diálogo (confirm) antes de limpar os dados preenchidos
    formCadastro.addEventListener('reset', (evento) => {
        const confirmarLimpeza = confirm('Tem certeza que deseja limpar todos os campos do cadastro?');
        if (!confirmarLimpeza) {
            evento.preventDefault();
            return;
        }

        // Remove estados visuais de erro, oculta sucesso e volta senhas para oculto
        limparErro(inputNome, 'erro-nome');
        limparErro(inputEmail, 'erro-email');
        limparErro(inputSenha, 'erro-senha');
        if (inputConfirmarSenha) limparErro(inputConfirmarSenha, 'erro-confirmar-senha');
        limparErro(inputTelefone, 'erro-telefone');
        ocultarMensagemSucesso(boxSucesso);
        resetarCamposSenha();
    });

    // Validação completa no envio (submit)
    formCadastro.addEventListener('submit', (evento) => {
        evento.preventDefault();
        let formularioValido = true;

        // Nome
        if (inputNome.value.trim().length < 3) {
            mostrarErro(inputNome, 'erro-nome', 'O nome deve ter no mínimo 3 caracteres.');
            formularioValido = false;
        } else {
            limparErro(inputNome, 'erro-nome');
        }

        // E-mail
        const emailValor = inputEmail.value.trim();
        if (!emailValor.includes('@') || !emailValor.includes('.')) {
            mostrarErro(inputEmail, 'erro-email', 'Digite um e-mail válido com "@".');
            formularioValido = false;
        } else {
            limparErro(inputEmail, 'erro-email');
        }

        // Senha (tamanho mínimo)
        const senhaValor = inputSenha.value.trim();
        if (senhaValor.length < 6) {
            mostrarErro(inputSenha, 'erro-senha', 'A senha precisa ter pelo menos 6 caracteres.');
            formularioValido = false;
        } else {
            limparErro(inputSenha, 'erro-senha');
        }

        // Confirmação de senha (senhas iguais)
        if (inputConfirmarSenha) {
            const confirmarValor = inputConfirmarSenha.value.trim();
            if (confirmarValor === '' || confirmarValor !== senhaValor) {
                mostrarErro(inputConfirmarSenha, 'erro-confirmar-senha', 'As senhas não coincidem.');
                formularioValido = false;
            } else {
                limparErro(inputConfirmarSenha, 'erro-confirmar-senha');
            }
        }

        // Telefone
        if (inputTelefone.value.trim().length < 15) {
            mostrarErro(inputTelefone, 'erro-telefone', 'Preencha o telefone completo com DDD.');
            formularioValido = false;
        } else {
            limparErro(inputTelefone, 'erro-telefone');
        }

        if (formularioValido) {
            // Mostra a div flutuante de sucesso na tela
            exibirMensagemSucesso(boxSucesso, 'Cadastro realizado com sucesso!');

            // Limpa os campos sem disparar o confirm() do botão reset
            HTMLFormElement.prototype.reset.call(formCadastro);
            resetarCamposSenha();
        } else {
            ocultarMensagemSucesso(boxSucesso);
        }
    });
}

// 5. MOSTRAR / OCULTAR SENHA (Alterna tipo do input e ícones via classList)
function inicializarMostrarSenha() {
    const botoesOlho = document.querySelectorAll('.eye-toggle');

    botoesOlho.forEach((botao) => {
        botao.addEventListener('click', () => {
            const idInput = botao.getAttribute('data-target');
            const inputSenha = document.getElementById(idInput);
            const iconeAberto = botao.querySelector('.icon-eye-open');
            const iconeFechado = botao.querySelector('.icon-eye-closed');

            if (!inputSenha || !iconeAberto || !iconeFechado) return;

            const mostrar = inputSenha.type === 'password';
            inputSenha.type = mostrar ? 'text' : 'password';

            iconeAberto.classList.toggle('oculto', mostrar);
            iconeFechado.classList.toggle('oculto', !mostrar);

            botao.setAttribute('aria-label', mostrar ? 'Ocultar senha' : 'Mostrar senha');
        });
    });
}