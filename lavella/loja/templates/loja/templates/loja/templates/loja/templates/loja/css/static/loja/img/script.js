'use strict'; // Ativa o modo estrito: ajuda a evitar erros comuns no código

/* ===== CARROSSEL DO BANNER ===== */
const imagensBanner = ['img/banner.jpg', 'img/brinco-folhas.jpg', 'img/anel-flor.jpg']; // Lista das fotos que se alternam no banner
const fundoReserva = 'radial-gradient(circle at 40% 40%, #C79B8A, #8F5E63)'; // Degradê usado caso a foto não carregue
const banner = document.querySelector('.banner__imagem'); // Pega a área da foto do banner
const setaEsquerda = document.querySelector('.banner__seta--esquerda'); // Pega a seta de voltar
const setaDireita = document.querySelector('.banner__seta--direita'); // Pega a seta de avançar
const pontos = document.querySelectorAll('.ponto'); // Pega todos os pontinhos indicadores
let slideAtual = 0; // Guarda qual slide está sendo mostrado (começa no primeiro)
let temporizador = null; // Guarda a troca automática para poder reiniciá-la

function mostrarSlide(indice) { // Função que mostra o slide de número "indice"
  slideAtual = (indice + imagensBanner.length) % imagensBanner.length; // Faz o número voltar ao início/fim da lista (carrossel infinito)
  banner.style.opacity = 0; // Esconde a foto aos poucos (efeito de desaparecer)
  setTimeout(function () { // Espera a foto sumir antes de trocá-la
    banner.style.backgroundImage = "url('" + imagensBanner[slideAtual] + "'), " + fundoReserva; // Troca a foto do banner
    banner.style.opacity = 1; // Faz a nova foto aparecer
  }, 300); // Tempo de espera: 300 milissegundos
  pontos.forEach(function (ponto, posicao) { // Passa por cada pontinho
    ponto.classList.toggle('ponto--ativo', posicao === slideAtual); // Destaca só o ponto do slide atual
  }); // Fecha a passagem pelos pontos
} // Fecha a função mostrarSlide

function iniciarTemporizador() { // Função que liga a troca automática
  clearInterval(temporizador); // Cancela a contagem anterior, se existir
  temporizador = setInterval(function () { // Cria uma nova contagem repetida
    mostrarSlide(slideAtual + 1); // A cada ciclo, vai para o próximo slide
  }, 5000); // Troca a cada 5 segundos
} // Fecha a função iniciarTemporizador

setaEsquerda.addEventListener('click', function () { // Quando clicar na seta esquerda
  mostrarSlide(slideAtual - 1); // Volta um slide
  iniciarTemporizador(); // Reinicia a contagem automática
}); // Fecha o clique da seta esquerda

setaDireita.addEventListener('click', function () { // Quando clicar na seta direita
  mostrarSlide(slideAtual + 1); // Avança um slide
  iniciarTemporizador(); // Reinicia a contagem automática
}); // Fecha o clique da seta direita

pontos.forEach(function (ponto, posicao) { // Passa por cada pontinho
  ponto.addEventListener('click', function () { // Quando clicar no pontinho
    mostrarSlide(posicao); // Vai direto para o slide correspondente
    iniciarTemporizador(); // Reinicia a contagem automática
  }); // Fecha o clique do ponto
}); // Fecha a passagem pelos pontos

iniciarTemporizador(); // Liga a troca automática assim que a página abre

/* ===== FAVORITOS (CORAÇÃO) ===== */
const botoesFavorito = document.querySelectorAll('.produto__favorito'); // Pega todos os corações dos produtos

botoesFavorito.forEach(function (botao) { // Passa por cada coração
  botao.addEventListener('click', function () { // Quando clicar no coração
    const ativo = botao.classList.toggle('produto__favorito--ativo'); // Liga ou desliga o estado de favorito
    botao.textContent = ativo ? '♥' : '♡'; // Coração cheio se favoritado, vazio se não
    botao.setAttribute('aria-pressed', ativo); // Avisa leitores de tela se está favoritado
  }); // Fecha o clique do coração
}); // Fecha a passagem pelos corações

/* ===== CARRINHO DE COMPRAS ===== */
const contadorCarrinho = document.querySelector('.acoes__contador'); // Pega a bolinha com o número do carrinho
const infosProdutos = document.querySelectorAll('.produto__info'); // Pega o texto de cada produto
let itensNoCarrinho = 0; // Guarda quantos itens estão no carrinho

infosProdutos.forEach(function (info) { // Passa por cada produto
  const botaoComprar = document.createElement('button'); // Cria um botão novo
  botaoComprar.className = 'produto__comprar'; // Dá ao botão a classe de estilo do CSS
  botaoComprar.textContent = 'Adicionar ao carrinho'; // Define o texto do botão
  info.appendChild(botaoComprar); // Coloca o botão dentro das informações do produto
  botaoComprar.addEventListener('click', function () { // Quando clicar no botão
    itensNoCarrinho = itensNoCarrinho + 1; // Soma 1 item no carrinho
    contadorCarrinho.textContent = itensNoCarrinho; // Mostra o novo número na bolinha
    botaoComprar.textContent = '✔ Adicionado!'; // Confirma a ação para a pessoa
    setTimeout(function () { // Espera um pouco antes de voltar o texto
      botaoComprar.textContent = 'Adicionar ao carrinho'; // Volta ao texto original
    }, 1500); // Tempo de espera: 1,5 segundo
  }); // Fecha o clique do botão
}); // Fecha a passagem pelos produtos

/* ===== NEWSLETTER ===== */
const formulario = document.querySelector('.newsletter'); // Pega o formulário de inscrição
const campoEmail = document.getElementById('email'); // Pega o campo onde se digita o e-mail
const mensagem = document.getElementById('mensagem-newsletter'); // Pega o espaço da mensagem de resposta

formulario.addEventListener('submit', function (evento) { // Quando o formulário for enviado
  evento.preventDefault(); // Impede a página de recarregar
  const email = campoEmail.value.trim(); // Lê o e-mail e remove espaços das pontas
  if (email === '' || !email.includes('@')) { // Se estiver vazio ou sem arroba
    mensagem.textContent = '✖ Digite um e-mail válido.'; // Mostra a mensagem de erro
    return; // Para a função aqui
  } // Fecha a verificação de erro
  mensagem.textContent = '✔ Inscrição realizada com sucesso!'; // Mostra a mensagem de sucesso
  formulario.reset(); // Limpa o campo de e-mail
}); // Fecha o envio do formulário