// Mensagem de boas-vindas
console.log("Vai, Corinthians! 🖤🤍");

// Efeito ao clicar nos links do menu
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function() {
        console.log("Seção acessada: " + this.textContent);
    });
});

// Animação de entrada das seções
const secoes = document.querySelectorAll("section");

const observador = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add("visivel");
        }
    });
}, {
    threshold: 0.12
});

secoes.forEach(secao => {
    observador.observe(secao);
});

// ABRIR JANELAS DE INFORMAÇÕES
const modal = document.getElementById("modalInfo");
const modalTitulo = document.getElementById("modalTitulo");
const modalTexto = document.getElementById("modalTexto");

document.querySelectorAll(".saiba-mais").forEach(botao => {
    botao.addEventListener("click", () => {
        modalTitulo.textContent = botao.dataset.title;
        modalTexto.textContent = botao.dataset.info;
        modal.classList.add("aberto");
    });
});

// FECHAR JANELA
function fecharJanela() {
    modal.classList.remove("aberto");
}

document.getElementById("fecharModal")
    .addEventListener("click", fecharJanela);

document.getElementById("botaoFechar")
    .addEventListener("click", fecharJanela);

modal.addEventListener("click", event => {
    if (event.target === modal) {
        fecharJanela();
    }
});

// QUIZ DO CORINTHIANS
document.querySelectorAll(".resposta").forEach(botao => {
    botao.addEventListener("click", () => {
        const resultado = document.getElementById("resultado-quiz");

        if (botao.dataset.correta === "true") {
            resultado.textContent = "ACERTOU! O Corinthians foi fundado em 1910! 🖤";
        } else {
            resultado.textContent = "Não foi dessa vez! Tente novamente.";
        }
    });
});

const perguntasQuiz = [
    {
        pergunta: "Em que ano o Corinthians foi fundado?",
        opcoes: ["1908", "1910", "1912", "1920"],
        correta: 1
    },
    {
        pergunta: "Em qual bairro de São Paulo o Corinthians foi fundado?",
        opcoes: ["Tatuapé", "Mooca", "Bom Retiro", "Itaquera"],
        correta: 2
    },
    {
        pergunta: "Qual é o mascote mais conhecido do Corinthians?",
        opcoes: ["Leão", "Gavião", "Mosqueteiro", "Tigre"],
        correta: 2
    },
    {
        pergunta: "Qual é o apelido da torcida corinthiana?",
        opcoes: ["Fiel", "Nação Azul", "Torcida Jovem", "Furacão"],
        correta: 0
    },
    {
        pergunta: "Em que ano o Corinthians conquistou sua primeira Libertadores?",
        opcoes: ["2000", "2005", "2012", "2015"],
        correta: 2
    },
    {
        pergunta: "Contra qual equipe foi a final do Mundial de Clubes de 2012?",
        opcoes: ["Barcelona", "Chelsea", "Real Madrid", "Bayern"],
        correta: 1
    },
    {
        pergunta: "Quem marcou o gol do título mundial de 2012?",
        opcoes: ["Emerson Sheik", "Paulinho", "Guerrero", "Danilo"],
        correta: 2
    },
    {
        pergunta: "Qual é o nome do estádio do Corinthians?",
        opcoes: ["Morumbi", "Allianz Parque", "Neo Química Arena", "Vila Belmiro"],
        correta: 2
    },
    {
        pergunta: "Em que ano foi inaugurada a Neo Química Arena?",
        opcoes: ["2010", "2012", "2014", "2016"],
        correta: 2
    },
    {
        pergunta: "Quem ficou conhecido como Doutor Sócrates?",
        opcoes: ["Um treinador", "Um ídolo do Corinthians", "Um árbitro", "Um presidente"],
        correta: 1
    },
    {
        pergunta: "Qual jogador ficou conhecido como o Pé de Anjo?",
        opcoes: ["Marcelinho Carioca", "Ronaldo Fenômeno", "Neto", "Rivelino"],
        correta: 0
    },
    {
        pergunta: "Qual foi o ano da Democracia Corinthiana?",
        opcoes: ["1977", "1982", "1990", "2000"],
        correta: 1
    },
    {
        pergunta: "Qual jogador marcou o gol que encerrou o jejum de títulos em 1977?",
        opcoes: ["Sócrates", "Basílio", "Rivelino", "Neto"],
        correta: 1
    },
    {
        pergunta: "Como é conhecido o time feminino do Corinthians?",
        opcoes: ["As Guerreiras", "As Brabas", "As Feras", "As Poderosas"],
        correta: 1
    },
    {
        pergunta: "Qual é o nome completo do clube?",
        opcoes: [
            "Corinthians Futebol Clube",
            "Sport Club Corinthians Paulista",
            "Clube Atlético Corinthians",
            "Sport Paulista Corinthians"
        ],
        correta: 1
    }
];

let perguntaAtual = 0;
let acertos = 0;
let respondeu = false;

function carregarPergunta() {
    respondeu = false;

    const pergunta = perguntasQuiz[perguntaAtual];

    document.getElementById("numero-pergunta").textContent =
        `Pergunta ${perguntaAtual + 1} de 15`;

    document.getElementById("pontuacao").textContent =
        `Acertos: ${acertos}`;

    document.getElementById("pergunta").textContent =
        pergunta.pergunta;

    document.getElementById("mensagem-quiz").textContent = "";

    document.getElementById("barra-progresso").style.width =
        `${(perguntaAtual / 15) * 100}%`;

    document.getElementById("proxima-pergunta").disabled = true;

    const alternativas = document.getElementById("alternativas");
    alternativas.innerHTML = "";

    pergunta.opcoes.forEach((opcao, indice) => {
        const botao = document.createElement("button");

        botao.className = "alternativa";
        botao.textContent = opcao;

        botao.onclick = () => selecionarResposta(indice, botao);

        alternativas.appendChild(botao);
    });
}

function selecionarResposta(indice, botaoEscolhido) {
    if (respondeu) return;

    respondeu = true;

    const pergunta = perguntasQuiz[perguntaAtual];
    const botoes = document.querySelectorAll(".alternativa");

    botoes.forEach((botao, i) => {
        botao.disabled = true;

        if (i === pergunta.correta) {
            botao.classList.add("correta");
        }
    });

    if (indice === pergunta.correta) {
        acertos++;
        document.getElementById("mensagem-quiz").textContent =
            "✓ Muito bem! Resposta correta!";
    } else {
        botaoEscolhido.classList.add("errada");

        document.getElementById("mensagem-quiz").textContent =
            "✗ Não foi dessa vez! A resposta correta está em verde.";
    }

    document.getElementById("pontuacao").textContent =
        `Acertos: ${acertos}`;

    document.getElementById("proxima-pergunta").disabled = false;

    document.getElementById("proxima-pergunta").textContent =
        perguntaAtual === 14 ? "VER RESULTADO" : "PRÓXIMA PERGUNTA →";
}

function proximaPergunta() {
    if (!respondeu) return;

    perguntaAtual++;

    if (perguntaAtual < perguntasQuiz.length) {
        carregarPergunta();
    } else {
        mostrarResultado();
    }
}

function mostrarResultado() {
    document.getElementById("pergunta").style.display = "none";
    document.getElementById("alternativas").style.display = "none";
    document.getElementById("mensagem-quiz").style.display = "none";
    document.getElementById("proxima-pergunta").style.display = "none";

    document.getElementById("numero-pergunta").style.display = "none";
    document.getElementById("pontuacao").style.display = "none";

    document.getElementById("barra-progresso").style.width = "100%";

    let mensagem = "";

    if (acertos >= 13) {
        mensagem = "Você é um verdadeiro especialista na história do Timão!";
    } else if (acertos >= 9) {
        mensagem = "Mandou muito bem! Você conhece bastante o Corinthians!";
    } else if (acertos >= 5) {
        mensagem = "Bom resultado! Mas ainda dá para aprender mais sobre o Timão.";
    } else {
        mensagem = "Continue conhecendo a história do Corinthians e tente novamente!";
    }

    document.getElementById("resultado-texto").innerHTML =
        `Você acertou <strong>${acertos} de 15 perguntas!</strong><br><br>${mensagem}`;

    document.getElementById("resultado-quiz").style.display = "block";
}

function reiniciarQuiz() {
    perguntaAtual = 0;
    acertos = 0;

    document.getElementById("pergunta").style.display = "block";
    document.getElementById("alternativas").style.display = "grid";
    document.getElementById("mensagem-quiz").style.display = "block";
    document.getElementById("proxima-pergunta").style.display = "inline-block";

    document.getElementById("numero-pergunta").style.display = "inline";
    document.getElementById("pontuacao").style.display = "inline";

    document.getElementById("resultado-quiz").style.display = "none";

    carregarPergunta();
}

carregarPergunta();

/* ===== MEMÓRIA CORINTHIANA: 2 JOGADORES ===== */

const simbolosMemoria = [
  "⚽", "🏆", "🦅", "🏟️", "👕",
  "⭐", "🥇", "🏁", "📣", "🖤",
  "🤍", "🥅", "🎽", "🏅", "🔥",
  "⚫", "⚪", "🎟️", "🏆", "🦅"
];

let cartasMemoria = [];
let cartasViradas = [];
let paresEncontrados = 0;
let jogadasMemoria = 0;
let jogadorAtual = 1;
let pontosJogadores = [0, 0];
let bloqueioMemoria = false;

function iniciarMemoria() {
  const tabuleiro = document.getElementById("memoria-tabuleiro");
  if (!tabuleiro) return;

  cartasMemoria = [...simbolosMemoria, ...simbolosMemoria]
    .map((simbolo, indice) => ({ simbolo, indice }))
    .sort(() => Math.random() - 0.5);

  cartasViradas = [];
  paresEncontrados = 0;
  jogadasMemoria = 0;
  jogadorAtual = 1;
  pontosJogadores = [0, 0];
  bloqueioMemoria = false;

  tabuleiro.innerHTML = "";

  cartasMemoria.forEach((carta, indice) => {
    const botao = document.createElement("button");
    botao.className = "carta-memoria";
    botao.textContent = "?";
    botao.dataset.indice = indice;
    botao.onclick = () => virarCarta(indice);
    tabuleiro.appendChild(botao);
  });

  atualizarMemoria();
  document.getElementById("memoria-mensagem").textContent =
    "Encontre os pares!";
}

function atualizarMemoria() {
  const modo = document.getElementById("modo-memoria").value;

  document.getElementById("memoria-movimentos").textContent =
    "Jogadas: " + jogadasMemoria;

  document.getElementById("memoria-pares").textContent =
    "Pares encontrados: " + paresEncontrados + "/20";

  document.getElementById("placar-jogador1").textContent =
    "Jogador 1: " + pontosJogadores[0] + " pares";

  document.getElementById("placar-jogador2").textContent =
    modo === "2"
      ? "Jogador 2: " + pontosJogadores[1] + " pares"
      : "Modo individual";

  document.getElementById("vez-memoria").textContent =
    modo === "2" ? "Vez do Jogador " + jogadorAtual : "Sua vez!";
}

function virarCarta(indice) {
  if (bloqueioMemoria || cartasViradas.includes(indice)) return;

  const botoes = document.querySelectorAll(".carta-memoria");
  const botao = botoes[indice];

  if (botao.classList.contains("encontrada")) return;

  botao.textContent = cartasMemoria[indice].simbolo;
  botao.classList.add("virada");
  cartasViradas.push(indice);

  if (cartasViradas.length === 2) {
    jogadasMemoria++;

    const [a, b] = cartasViradas;
    const cartaA = cartasMemoria[a];
    const cartaB = cartasMemoria[b];

    if (cartaA.simbolo === cartaB.simbolo) {
      botoes[a].classList.add("encontrada");
      botoes[b].classList.add("encontrada");

      pontosJogadores[jogadorAtual - 1]++;
      paresEncontrados++;
      cartasViradas = [];

      document.getElementById("memoria-mensagem").textContent =
        "Acertou! Você encontrou um par!";

      if (paresEncontrados === 20) {
        const modo = document.getElementById("modo-memoria").value;
        let resultado = "Jogo encerrado!";

        if (modo === "2") {
          if (pontosJogadores[0] > pontosJogadores[1]) {
            resultado = "Jogador 1 venceu!";
          } else if (pontosJogadores[1] > pontosJogadores[0]) {
            resultado = "Jogador 2 venceu!";
          } else {
            resultado = "Empate!";
          }
        } else {
          resultado = "Parabéns! Você encontrou todos os pares!";
        }

        document.getElementById("memoria-mensagem").textContent = resultado;
      }
    } else {
      bloqueioMemoria = true;

      setTimeout(() => {
        botoes[a].textContent = "?";
        botoes[b].textContent = "?";
        botoes[a].classList.remove("virada");
        botoes[b].classList.remove("virada");

        cartasViradas = [];

        if (document.getElementById("modo-memoria").value === "2") {
          jogadorAtual = jogadorAtual === 1 ? 2 : 1;
        }

        bloqueioMemoria = false;
        atualizarMemoria();
      }, 900);

      document.getElementById("memoria-mensagem").textContent =
        "Não formou um par! Próximo jogador.";
    }

    atualizarMemoria();
  }
}

/* ===== ENCONTRE AS 20 DIFERENÇAS ===== */

const totalDiferencas = 20;
let diferencasAchadas = [];

const itensCenaA = [
  "⚽", "🏆", "🦅", "⭐", "👕",
  "🥇", "🏟️", "📣", "🥅", "🎟️",
  "⚫", "⚪", "🔥", "🏁", "🎽",
  "🤍", "🖤", "🌟", "🏅", "🎉"
];

const itensCenaB = [
  "🏀", "🥇", "🦉", "🌟", "🎽",
  "🏆", "🏫", "📢", "⚽", "🎫",
  "🔴", "🔵", "✨", "🚩", "👕",
  "💛", "💙", "⭐", "🥈", "🎊"
];

function criarCenaDiferencas() {
  const cenaA = document.getElementById("imagem-diferencas-a");
  const cenaB = document.getElementById("imagem-diferencas-b");

  cenaA.innerHTML = "<h3>Imagem A</h3>";
  cenaB.innerHTML = "<h3>Imagem B</h3>";

  itensCenaA.forEach((item, i) => {
    const elemento = document.createElement("span");
    elemento.className = "item-cena";
    elemento.textContent = item;
    cenaA.appendChild(elemento);
  });

  itensCenaB.forEach((item, i) => {
    const botao = document.createElement("button");
    botao.className = "item-cena alvo-diferenca";
    botao.textContent = item;
    botao.onclick = () => marcarDiferenca(i, botao);
    cenaB.appendChild(botao);
  });
}

function marcarDiferenca(indice, botao) {
  if (diferencasAchadas.includes(indice)) return;

  diferencasAchadas.push(indice);
  botao.classList.add("diferenca-achada");
  botao.disabled = true;

  document.getElementById("diferencas-contagem").textContent =
    "Diferenças encontradas: " + diferencasAchadas.length + "/20";

  if (diferencasAchadas.length === totalDiferencas) {
    document.getElementById("diferencas-mensagem").textContent =
      "Parabéns! Você encontrou as 20 diferenças!";
  } else {
    document.getElementById("diferencas-mensagem").textContent =
      "Boa! Continue procurando!";
  }
}

function reiniciarDiferencas() {
  diferencasAchadas = [];
  document.getElementById("diferencas-contagem").textContent =
    "Diferenças encontradas: 0/20";
  document.getElementById("diferencas-mensagem").textContent =
    "Encontre as diferenças na imagem da direita!";
  criarCenaDiferencas();
}

/* INICIAR OS JOGOS */

iniciarMemoria();
reiniciarDiferencas();