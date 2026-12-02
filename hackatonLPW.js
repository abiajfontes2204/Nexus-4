const perguntas = [
  {
    q: "Qual é o papel principal de cada tecnologia na base de uma página web?",
    opcoes: [
      "HTML estrutura, CSS estiliza e JavaScript adiciona interatividade",
      "CSS estrutura, JavaScript cria o banco de dados e HTML estiliza",
      "HTML roda no servidor e CSS faz requisições HTTP"
    ],
    certa: 0,
    exp: "Na web, HTML define a estrutura/conteúdo, CSS cuida da apresentação visual e JavaScript controla o comportamento dinâmico."
  },
  {
    q: "O que significa a execução 'client-side' (lado do cliente)?",
    opcoes: [
      "O código é executado principalmente no navegador do usuário",
      "O código roda apenas no banco de dados da empresa",
      "A página só funciona sem conexão de rede"
    ],
    certa: 0,
    exp: "Client-side refere-se ao processamento que ocorre no navegador do usuário, como validações e manipulação da tela."
  },
  {
    q: "O que é o DOM (Document Object Model) no JavaScript para web?",
    opcoes: [
      "A representação em árvore do documento HTML que o JavaScript pode ler e alterar",
      "Um protocolo de transferência de arquivos entre servidores",
      "Um editor de imagens vetoriais no navegador"
    ],
    certa: 0,
    exp: "O DOM expõe os elementos da página como objetos para que o JavaScript altere textos, estilos, classes e eventos."
  },
  {
    q: "Qual método HTTP é tradicionalmente usado para buscar ou ler dados de um recurso na web?",
    opcoes: ["GET", "DELETE", "CONNECT"],
    certa: 0,
    exp: "O método GET solicita dados de um recurso especificado, enquanto POST costuma enviar dados para criação/processamento."
  },
  {
    q: "Qual formato leve de troca de dados é muito usado entre front-end e APIs web?",
    opcoes: ["JSON", "BMP", "WAV"],
    certa: 0,
    exp: "JSON (JavaScript Object Notation) é um formato textual simples e estruturado, muito usado para trocar dados em aplicações web."
  },
  {
    q: "Qual é uma vantagem de separar o código em arquivos HTML, CSS e JS?",
    opcoes: [
      "Facilita a organização, a manutenção e o reaproveitamento do código",
      "Impede que o navegador carregue a página",
      "Elimina a necessidade de testar no navegador"
    ],
    certa: 0,
    exp: "Separar estrutura (HTML), estilo (CSS) e lógica (JS) deixa o projeto mais legível e fácil de manter."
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
