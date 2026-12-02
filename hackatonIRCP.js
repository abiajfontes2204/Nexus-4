const perguntas = [
  {
    q: "Qual rede sem fio de curto alcance é comum para ligar celulares, fones ou notebooks (WPAN)?",
    opcoes: ["Bluetooth", "WiMAX", "ADSL"],
    certa: 0,
    exp: "Na Aula 1, o Bluetooth é citado como exemplo clássico de rede pessoal sem fio (WPAN)."
  },
  {
    q: "Em qual camada do Modelo OSI ficam protocolos como HTTP, DNS, FTP e SMTP?",
    opcoes: ["Camada 2 (Enlace)", "Camada 7 (Aplicação)", "Camada 1 (Física)"],
    certa: 1,
    exp: "Na Aula 2, a Camada 7 (Aplicação) engloba serviços e protocolos como HTTP, DNS, FTP e SMTP."
  },
  {
    q: "Qual equipamento lê o endereço MAC e envia o quadro apenas para a porta de destino?",
    opcoes: ["Hub", "Switch", "Cabo coaxial"],
    certa: 1,
    exp: "Na Aula 3, o Switch opera na Camada 2 e encaminha o quadro apenas para a porta do MAC de destino."
  },
  {
    q: "Qual técnica do cabo par trançado ajuda a reduzir interferências entre fios?",
    opcoes: ["Efeito cancelamento", "Flooding", "Simplex"],
    certa: 0,
    exp: "Na Aula 4, o entrelaçamento dos pares gera campos opostos que se anulam (efeito cancelamento)."
  },
  {
    q: "Qual meio de transmissão sem fio exige 'visada' em linha reta entre antenas?",
    opcoes: ["Micro-ondas", "Rede doméstica em estrela", "Cabo par trançado"],
    certa: 0,
    exp: "Na Aula 5, as micro-ondas viajam em linha reta e precisam de visada direta entre as antenas."
  },
  {
    q: "Qual padrão IEEE define as redes locais cabeadas Ethernet?",
    opcoes: ["IEEE 802.3", "IEEE 802.15", "IEEE 802.16"],
    certa: 0,
    exp: "Na Aula 6, o padrão IEEE 802.3 especifica as redes Ethernet com controle CSMA/CD."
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
    elPergunta.textContent = `Fim do jogo! Fizeste ${pontos} de ${perguntas.length * 10} pontos.`;
    elOpcoes.innerHTML = "";
    elExplicacao.textContent = "Queres tentar melhorar a pontuação?";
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
