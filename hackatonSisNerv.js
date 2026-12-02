const perguntas = [
  {
    q: "Aproximadamente quantos neurônios existem no cérebro humano e qual velocidade o impulso nervoso pode atingir em fibras mielinizadas?",
    opcoes: [
      "86 bilhões de neurônios e até 430 km/h",
      "86 milhões de neurônios e até 43 km/h",
      "10 bilhões de neurônios e até 100 km/h"
    ],
    certa: 0,
    exp: "O cérebro possui cerca de 86 bilhões de neurônios, mais de 100 trilhões de sinapses e impulsos de até 430 km/h em fibras mielinizadas."
  },
  {
    q: "O que ocorre na etapa de 'Despolarização' quando o neurônio gera eletricidade?",
    opcoes: [
      "Canais de sódio (Na+) abrem e o sódio entra, tornando o interior positivo (+30 mV)",
      "Canais de potássio (K+) abrem e o potássio entra, deixando o interior em -70 mV",
      "A bomba de sódio e potássio desliga permanentemente o neurônio"
    ],
    certa: 0,
    exp: "Após atingir o limiar (-55 mV), abrem-se os canais de Na+, o sódio entra e o interior chega a +30 mV (processo que dura cerca de 1 a 2 ms)."
  },
  {
    q: "Por que a bainha de mielina e os nódulos de Ranvier aceleram a condução do impulso nervoso?",
    opcoes: [
      "Permitem a condução saltatória, em que o impulso 'pula' entre os nódulos com economia de energia",
      "Impedem que qualquer neurotransmissor seja liberado na sinapse",
      "Fazem o neurônio realizar mitose rapidamente"
    ],
    certa: 0,
    exp: "Na condução saltatória, o impulso salta pelos nódulos de Ranvier, aumentando muito a velocidade e economizando energia."
  },
  {
    q: "Qual neurotransmissor é o principal excitatório do cérebro, ligado à aprendizagem, memória e raciocínio?",
    opcoes: ["Glutamato", "GABA", "Serotonina"],
    certa: 0,
    exp: "O Glutamato é o principal neurotransmissor excitatório (importante nos estudos), enquanto o GABA é o principal inibitório."
  },
  {
    q: "Por que o Sistema Nervoso Periférico (SNP) regenera com mais facilidade que o Sistema Nervoso Central (SNC)?",
    opcoes: [
      "No SNP as células de Schwann favorecem o crescimento do axônio; no SNC proteínas como Nogo, MAG e OMgp e a cicatriz glial bloqueiam o crescimento",
      "Porque o SNC não possui axônios nem mielina",
      "Porque apenas o cérebro faz mitose contínua após lesões graves"
    ],
    certa: 0,
    exp: "No SNP, as células de Schwann ajudam a guiar a regeneração; no SNC, proteínas inibitórias (Nogo, MAG, OMgp) e a cicatriz glial impedem o crescimento axonal."
  },
  {
    q: "Em qual fase do sono ocorrem os sonhos intensos com atonia muscular, e por que esquecemos muitos sonhos ao acordar?",
    opcoes: [
      "Na fase REM, quando há baixa atividade de neurotransmissores como a noradrenalina",
      "Na fase N1, devido ao excesso de sódio fora da célula",
      "Na fase N3, porque o hipocampo apaga todas as memórias motoras"
    ],
    certa: 0,
    exp: "Na fase REM ocorrem sonhos intensos e atonia muscular; a baixa atividade de noradrenalina dificulta fixar o sonho se ele não for anotado logo ao acordar."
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
