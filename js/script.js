

const formulario = document.getElementById('formReserva');

if (formulario) {
    formulario.addEventListener('submit', function (evento) {
        evento.preventDefault();

        const nome = document.getElementById('nome').value;
        const email = document.getElementById('email').value;
        const telefone = document.getElementById('telefone').value;
        const tipoEvento = document.getElementById('evento').value;
        const mensagem = document.getElementById('mensagem').value;

        const confirmou = confirm(
            'Confirma a reserva?\n\n' +
            'Nome: ' + nome + '\n' +
            'E-mail: ' + email + '\n' +
            'Telefone: ' + telefone + '\n' +
            'Evento: ' + tipoEvento + '\n' +
            'Mensagem: ' + mensagem
        );

        if (confirmou) {
            alert('Pedido recebido! Entraremos em contato em breve.');
            formulario.reset();
        }
    });
}

function mostrarHorario() {
    const status = document.getElementById('status-funcionamento');

    if (!status) {
        return;
    }

    const agora = new Date();
    const dia = agora.getDay();
    const hora = agora.getHours();
    let aberto = false;

    if (dia >= 1 && dia <= 5 && hora >= 18) {
        aberto = true;
    }

    if (dia === 6 && (hora < 1 || hora >= 18)) {
        aberto = true;
    }

    if (dia === 0 && (hora < 1 || (hora >= 19 && hora < 23))) {
        aberto = true;
    }

    if (aberto) {
        status.innerHTML = '<strong>Estamos abertos!</strong>';
        status.style.color = 'green';
    } else {
        status.innerHTML = '<strong>Estamos fechados no momento.</strong>';
        status.style.color = 'darkred';
    }
}

mostrarHorario();
setInterval(mostrarHorario, 60000);
const filtrosMenu = document.querySelectorAll('.filtro');
const itensMenu = document.querySelectorAll('.menu-item');
const botoesAdicionar = document.querySelectorAll('.adicionar');
const contadorPedido = document.getElementById('contador-pedido');
const listaPedido = document.getElementById('lista-pedido');
const totalPedido = document.getElementById('total-pedido');
const pedidoVazio = document.getElementById('pedido-vazio');
const mensagemPedido = document.getElementById('mensagem-pedido');
const botaoConfirmar = document.getElementById('confirmar-pedido');
const botaoLimpar = document.getElementById('limpar-pedido');
const pedido = new Map();

function atualizarPedido() {
    if (!listaPedido || !contadorPedido || !totalPedido) {
        return;
    }

    listaPedido.textContent = '';
    let quantidadeTotal = 0;
    let valorTotal = 0;

    pedido.forEach(function (item) {
        const linha = document.createElement('li');
        linha.textContent = item.quantidade + 'x ' + item.nome + ' — ' + formatarMoeda(item.preco * item.quantidade);
        listaPedido.appendChild(linha);
        quantidadeTotal += item.quantidade;
        valorTotal += item.preco * item.quantidade;
    });

    contadorPedido.textContent = quantidadeTotal;
    totalPedido.textContent = formatarMoeda(valorTotal);
    pedidoVazio.hidden = pedido.size > 0;
    botaoConfirmar.disabled = pedido.size === 0;
    botaoLimpar.disabled = pedido.size === 0;
}

function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

filtrosMenu.forEach(function (filtro) {
    filtro.addEventListener('click', function () {
        const categoriaEscolhida = filtro.dataset.categoria;

        itensMenu.forEach(function (item) {
            const categoriaItem = item.querySelector('.category').textContent.trim();
            item.hidden = categoriaEscolhida !== 'Todas' && categoriaItem !== categoriaEscolhida;
        });

        filtrosMenu.forEach(function (botao) {
            botao.classList.remove('ativo');
        });
        filtro.classList.add('ativo');
    });
});

botoesAdicionar.forEach(function (botao) {
    botao.addEventListener('click', function () {
        const cartao = botao.closest('.menu-item');
        const nome = cartao.querySelector('h2').textContent.trim();
        const preco = Number(cartao.querySelector('.price').textContent.replace('R$', '').replace('.', '').replace(',', '.').trim());
        const item = pedido.get(nome) || { nome: nome, preco: preco, quantidade: 0 };
        item.quantidade++;
        pedido.set(nome, item);
        mensagemPedido.textContent = nome + ' adicionado ao pedido.';
        atualizarPedido();
    });
});

if (botaoLimpar && botaoConfirmar) {
    botaoLimpar.addEventListener('click', function () {
        pedido.clear();
        mensagemPedido.textContent = 'Pedido limpo.';
        atualizarPedido();
    });

    botaoConfirmar.addEventListener('click', function () {
        if (pedido.size === 0) {
            return;
        }

        const resumo = Array.from(pedido.values()).map(function (item) {
            return item.quantidade + 'x ' + item.nome;
        }).join('\n');

        alert('Resumo do pedido:\n' + resumo + '\nTotal: ' + totalPedido.textContent);
        mensagemPedido.textContent = 'Resumo exibido. Os itens continuam listados acima.';
    });
}

atualizarPedido();
