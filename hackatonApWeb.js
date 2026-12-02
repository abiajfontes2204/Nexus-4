const perguntas = [
  {
    q: "Qual tag representa o corpo visível de uma página HTML?",
    opcoes: ["<body>", "<head>", "<hr>"],
    certa: 0,
    exp: "No material, <body> define o corpo da página, enquanto <head> é o cabeçalho."
  },
  {
    q: "Quais tags HTML5 são usadas para subscrito (como em H2O) e sobrescrito (como em x2)?",
    opcoes: ["<sub> e <sup>", "<ul> e <ol>", "<tr> e <td>"],
    certa: 0,
    exp: "<sub> cria texto subscrito e <sup> cria texto sobrescrito, como visto no exemplo de H2O e x2."
  },
  {
    q: "Quais tags são usadas para criar uma legenda associada a uma imagem dentro de <figure>?",
    opcoes: ["<figcaption>", "<th>", "<pre>"],
    certa: 0,
    exp: "No HTML5 apresentado no material, <figure> agrupa a imagem (<img>) e sua legenda (<figcaption>)."
  },
  {
    q: "Qual atributo da tag <img> fornece uma descrição caso a imagem não carregue?",
    opcoes: ["alt", "<tr>", "lang"],
    certa: 0,
    exp: "O atributo alt define a descrição alternativa da imagem quando ela não carrega."
  },
  {
    q: "Qual é a diferença entre <ul> e <ol>?",
    opcoes: [
      "<ul> cria lista desordenada e <ol> cria lista ordenada",
      "<ul> cria tabela e <ol> cria linha horizontal",
      "<ul> cria título e <ol> cria parágrafo"
    ],
    certa: 0,
    exp: "<ul> representa lista desordenada e <ol> representa lista ordenada, ambas com itens em <li>."
  },
  {
    q: "Em uma tabela HTML, qual tag define uma célula de título (geralmente na primeira linha)?",
    opcoes: ["<th>", "<br>", "<em>"],
    certa: 0,
    exp: "A tabela usa <table> para a tabela, <tr> para linhas, <td> para células comuns e <th> para célula de título."
  }
];

let indice = 0;
let pontos = 0;

const elProgresso = document.getElementById("progresso");
const elPontuacao = document.getElementById("pontuacao");
const elPergunta = document.getElementById("pergunta");
const elOpcoes = document.getElementById("opcoes");
const elExplicacao = document.getElementById("explicacao");
const btnProximo = document.getElementById("btn-proximo");
const btnReiniciar = document.getElementById("btn-reiniciar");

function mostrarPergunta() {
  const atual = perguntas[indice];
  elProgresso.textContent = `Pergunta ${indice + 1}/${perguntas.length}`;
  elPontuacao.textContent = `Pontos: ${pontos}`;
  elPergunta.textContent = atual.q;
  elExplicacao.textContent = "";
  elOpcoes.innerHTML = "";
  btnProximo.classList.add("hidden");

  atual.opcoes.forEach((texto, i) => {
    const botao = document.createElement("button");
    botao.className = "opcao-btn";
    botao.textContent = texto;
    botao.onclick = () => responder(i, botao);
    elOpcoes.appendChild(botao);
  });
}

function responder(escolha, botaoClicado) {
  const atual = perguntas[indice];
  const todosBotoes = elOpcoes.querySelectorAll("button");
  todosBotoes.forEach((b) => (b.disabled = true));

  if (escolha === atual.certa) {
    botaoClicado.classList.add("certa");
    pontos += 10;
    elPontuacao.textContent = `Pontos: ${pontos}`;
    elExplicacao.textContent = "Correto! " + atual.exp;
  } else {
    botaoClicado.classList.add("errada");
    todosBotoes[atual.certa].classList.add("certa");
    elExplicacao.textContent = "Incorreto. " + atual.exp;
  }

  btnProximo.classList.remove("hidden");
}

btnProximo.onclick = () => {
  indice++;
  if (indice < perguntas.length) {
    mostrarPergunta();
  } else {
    elPergunta.textContent = `Fim do jogo! Você fez ${pontos} de ${perguntas.length * 10} pontos.`;
    elOpcoes.innerHTML = "";
    elExplicacao.textContent = "Quer tentar melhorar a pontuação?";
    btnProximo.classList.add("hidden");
    btnReiniciar.classList.remove("hidden");
  }
};

btnReiniciar.onclick = () => {
  indice = 0;
  pontos = 0;
  btnReiniciar.classList.add("hidden");
  mostrarPergunta();
};

mostrarPergunta();
