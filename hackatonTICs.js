const perguntas = [
  {
    q: "O que significa a sigla TICs no texto?",
    opcoes: [
      "Tecnologias da Informação e Comunicação",
      "Técnicas Industriais de Combustíveis",
      "Tabelas Integradas de Cálculo"
    ],
    certa: 0,
    exp: "TICs significa Tecnologias da Informação e Comunicação: ferramentas e recursos para produzir, armazenar, organizar, compartilhar e transmitir informações."
  },
  {
    q: "Qual é uma característica das TICs destacada na primeira seção?",
    opcoes: [
      "Permitem transmitir informações de forma rápida, independentemente da distância",
      "Funcionam apenas dentro de laboratórios fechados",
      "Servem somente para armazenar documentos impressos"
    ],
    certa: 0,
    exp: "O texto ressalta que as TICs possibilitam a transmissão rápida de informações, independentemente da distância."
  },
  {
    q: "Como as TICs são utilizadas na área da Saúde segundo a tabela do texto?",
    opcoes: [
      "Prontuários eletrônicos, exames e telemedicina",
      "Drones, sensores e monitoramento de plantações",
      "GPS, aplicativos de transporte e controle de tráfego"
    ],
    certa: 0,
    exp: "Na Saúde, o texto cita prontuários eletrônicos, exames e telemedicina."
  },
  {
    q: "Qual opção reúne exemplos de TICs citados no texto?",
    opcoes: [
      "Smartphones, computadores, internet e Wi-Fi, videoconferências e tablets",
      "Máquinas de escrever, telégrafos e réguas de cálculo",
      "Apenas livros físicos e quadros-negros"
    ],
    certa: 0,
    exp: "Entre os exemplos citados estão smartphones, computadores, internet e Wi-Fi, videoconferências, televisão, rádio e tablets."
  },
  {
    q: "Na Agricultura, quais recursos aparecem na tabela como exemplo de uso das TICs?",
    opcoes: [
      "Drones, sensores e monitoramento de plantações",
      "Lojas virtuais, pagamentos digitais e vendas",
      "Serviços digitais e sistemas governamentais"
    ],
    certa: 0,
    exp: "A tabela aponta drones, sensores e monitoramento de plantações para a Agricultura."
  },
  {
    q: "Qual dos benefícios abaixo NÃO está entre os motivos listados para a importância das TICs?",
    opcoes: [
      "Aumentar a produtividade nas empresas",
      "Facilitar a comunicação entre pessoas",
      "Tornar o acesso à informação mais lento e difícil"
    ],
    certa: 2,
    exp: "Ao contrário, o texto afirma que as TICs permitem o acesso rápido à informação, facilitam a comunicação e aumentam a produtividade nas empresas."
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
