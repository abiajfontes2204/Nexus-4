const perguntas = [
  {
    q: "O que significa a sigla IoT (Internet of Things) apresentada no material?",
    opcoes: [
      "Conectar itens do dia a dia à rede mundial de computadores",
      "Um cabo de rede usado apenas em servidores",
      "Um sistema operacional exclusivo para celulares"
    ],
    certa: 0,
    exp: "A IoT refere-se à conectividade entre objetos do dia a dia e a internet, integrando mundo físico e digital."
  },
  {
    q: "Qual adjetivo vem do latim 'ubíque' e significa estar em toda parte ao mesmo tempo?",
    opcoes: ["Ubíquo", "Analógico", "Estático"],
    certa: 0,
    exp: "No material sobre Computação Ubíqua, 'ubíquo' vem do latim e significa estar em toda parte ao mesmo tempo."
  },
  {
    q: "Em qual década surgiu a 'realidade artificial' com Myron Krueger, antes dos simuladores multiusuários de Jaron Lanier?",
    opcoes: ["Década de 1970", "Década de 1950", "Década de 2010"],
    certa: 0,
    exp: "O material aponta Myron Krueger na década de 1970 e Jaron Lanier na década de 1980."
  },
  {
    q: "Qual das opções abaixo consta entre as aplicações de IoT listadas no documento?",
    opcoes: [
      "Estacionamento inteligente e gestão das águas",
      "Impressão matricial e disquetes",
      "Edição de fitas cassete"
    ],
    certa: 0,
    exp: "Estacionamento inteligente, gestão das águas, monitoramento de gás e pedágios estão entre as 8 aplicações citadas."
  },
  {
    q: "Quais placas aparecem no material ligadas a microcontroladores e plugar sensores, relés e LEDs?",
    opcoes: [
      "Raspberry Pi e Arduino Uno",
      "Placa de vídeo AGP e modem discado",
      "Scanner de mesa e impressora térmica"
    ],
    certa: 0,
    exp: "O documento destaca microcontroladores/placas como Raspberry Pi e Arduino Uno para conectar sensores, acelerômetros, relés, LEDs e motores."
  },
  {
    q: "O que Mark Weiser quis dizer com tecnologias profundas que 'desaparecem'?",
    opcoes: [
      "Elas se integram à vida cotidiana até se tornarem indistinguíveis dela",
      "Elas param de funcionar após alguns minutos de uso",
      "Elas só existem dentro de laboratórios fechados"
    ],
    certa: 0,
    exp: "Segundo a citação de Mark Weiser no material, as tecnologias mais profundas tecem-se no cotidiano até se tornarem indistinguíveis dele."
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
