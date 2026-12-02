const perguntas = [
  {
    q: "Em uma frase simples, o que é uma rede segundo o material?",
    opcoes: [
      "Conexão entre dispositivos para trocar dados e usar serviços",
      "Apenas a tela de um computador ligada na tomada",
      "Um cabo usado exclusivamente para carregar celulares"
    ],
    certa: 0,
    exp: "O material resume rede como a conexão entre dispositivos para trocar dados e usar serviços, por cabo ou Wi-Fi."
  },
  {
    q: "O que define melhor um 'servidor' de acordo com a aula?",
    opcoes: [
      "O papel de oferecer serviços e responder pedidos na rede",
      "Ser obrigatoriamente uma máquina gigante de um único fabricante",
      "Ser um aparelho que nunca se conecta a outros dispositivos"
    ],
    certa: 0,
    exp: "Servidor é um papel/função: é o computador que oferece um serviço e atende pedidos de outros dispositivos na rede."
  },
  {
    q: "Qual é o papel do 'cliente' na comunicação de rede?",
    opcoes: [
      "Fazer o pedido e consumir o serviço entregue pelo servidor",
      "Substituir todos os cabos e roteadores da escola",
      "Apenas desligar os servidores à noite"
    ],
    certa: 0,
    exp: "Cliente é quem pede e usa o serviço — como o PC do laboratório, celular, notebook ou tablet."
  },
  {
    q: "Qual é o fluxo básico de conversa entre cliente e servidor?",
    opcoes: [
      "Cliente pede -> Servidor recebe -> Servidor responde -> Cliente usa",
      "Servidor pede -> Cabo apaga -> Cliente desliga -> Rede reinicia",
      "Cliente imprime -> Servidor dorme -> Rede desconecta"
    ],
    certa: 0,
    exp: "A comunicação segue o ciclo: cliente pede, servidor recebe e processa, servidor responde e cliente usa o resultado."
  },
  {
    q: "Quais serviços de rede distribuem endereços IP e traduzem nomes em endereços?",
    opcoes: [
      "DHCP e DNS",
      "HDMI e USB",
      "JPEG e MP3"
    ],
    certa: 0,
    exp: "O material destaca os serviços de rede que distribuem endereços IP (DHCP) e traduzem nomes (DNS) para a rede funcionar."
  },
  {
    q: "Qual benefício o 'Servidor de Arquivos' traz em uma pasta compartilhada na escola?",
    opcoes: [
      "Centraliza pastas e controla permissões de leitura, edição e exclusão",
      "Apaga todos os arquivos dos alunos automaticamente toda hora",
      "Impede o uso de qualquer computador no laboratório"
    ],
    certa: 0,
    exp: "O servidor de arquivos guarda e organiza pastas com permissões, evitando perda de arquivos e bagunça."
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
