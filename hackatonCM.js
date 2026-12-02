const perguntas = [
  {
    q: "Qual cuidado o material recomenda ao instalar os LEDs do painel frontal em comparação aos botões?",
    opcoes: [
      "LEDs têm polaridade (+ e -) e botões não têm polaridade",
      "Botões têm polaridade e LEDs não têm polaridade",
      "Nenhum dos dois exige atenção à posição ou manual"
    ],
    certa: 0,
    exp: "O material destaca que LEDs possuem polaridade (+ e -), enquanto botões não têm polaridade, devendo sempre consultar o manual da placa-mãe."
  },
  {
    q: "Se o conector de áudio do gabinete tiver dois plugues ('HD AUDIO' e 'AC'97'), qual deve ser utilizado?",
    opcoes: [
      "O conector rotulado 'HD AUDIO', ignorando o 'AC'97'",
      "O conector rotulado 'AC'97', ignorando o 'HD AUDIO'",
      "Ligar os dois ao mesmo tempo no mesmo pino"
    ],
    certa: 0,
    exp: "Segundo o documento, quando houver ambos, deve-se usar 'HD AUDIO' e ignorar 'AC'97'."
  },
  {
    q: "Qual é a cor padrão indicada no texto para diferenciar portas USB 2.0 e USB 3.0?",
    opcoes: [
      "USB 2.0 são pretas e USB 3.0 são azuis",
      "USB 2.0 são azuis e USB 3.0 são pretas",
      "Ambas são sempre vermelhas"
    ],
    certa: 0,
    exp: "O material lembra que portas USB 2.0 são pretas, enquanto portas USB 3.0 são azuis."
  },
  {
    q: "Quais são os cabos de alimentação da placa-mãe citados na instalação da fonte?",
    opcoes: [
      "Cabo principal de 24 pinos e cabo do processador de 4 pinos (ATX12V) ou 8 pinos (EPS12V)",
      "Cabo VGA de 15 pinos e cabo PS/2",
      "Apenas um cabo USB 2.0"
    ],
    certa: 0,
    exp: "A fonte fornece o cabo principal de 24 pinos e o cabo do processador (ATX12V de 4 pinos ou EPS12V de 8 pinos)."
  },
  {
    q: "O que NÃO deve ser feito ao fixar a placa-mãe no gabinete segundo o texto?",
    opcoes: [
      "Colocar a espuma antiestática entre a placa-mãe e a bandeja metálica",
      "Alinhar os furos com os suportes da bandeja",
      "Conferir se rebarbas bloqueiam conectores traseiros"
    ],
    certa: 0,
    exp: "Colocar a espuma antiestática atrás da placa-mãe bloqueia o fluxo de ar e pode causar superaquecimento (assim como não se deve usar arruelas de cartolina)."
  },
  {
    q: "Onde costumam ficar os conectores de alimentação de ventoinhas na placa-mãe e o que observar no RGB?",
    opcoes: [
      "Rotulados como SYSFAN/CHA_FAN, e no RGB observar a marcação de pino 1 para não inverter",
      "Apenas dentro da fonte de alimentação, sem marcação",
      "Na porta de rede RJ-45"
    ],
    certa: 0,
    exp: "Conectores de ventoinha costumam vir como SYSFAN ou CHA_FAN, e em conectores RGB é preciso alinhar a marcação de pino 1 para evitar instalação invertida."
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
    elExplicacao.textContent = "Caso não tenha feito 60 pontos, quer tentar melhorar a pontuação?";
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
