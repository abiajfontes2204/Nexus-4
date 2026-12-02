const perguntas = [
  {
    q: "Por que o tipo AB é apontado no material como 'Receptor Universal' no sistema ABO?",
    opcoes: [
      "Porque não possui anticorpos anti-A ou anti-B no plasma",
      "Porque não tem nenhum antígeno nas hemácias",
      "Porque só pode receber sangue do tipo B"
    ],
    certa: 0,
    exp: "O tipo AB não possui anticorpos anti-A nem anti-B no plasma, podendo receber sangue de qualquer tipo ABO."
  },
  {
    q: "Por que o tipo O é destacado no material como 'Doador Universal' no sistema ABO?",
    opcoes: [
      "Porque não apresenta antígenos A e B nas hemácias",
      "Porque não possui anticorpos no plasma",
      "Porque só pode doar para o próprio tipo O"
    ],
    certa: 0,
    exp: "Como não tem antígenos A e B nas hemácias, o sangue do tipo O pode ser transfundido para qualquer tipo ABO."
  },
  {
    q: "O que pode acontecer em transfusões incompatíveis quando ocorre a reação antígeno-anticorpo e aglutinação?",
    opcoes: [
      "Aglutinação pode bloquear vasos sanguíneos, causar falha de órgãos e ser fatal",
      "Aumenta a produção de oxigênio sem nenhum risco",
      "Apenas muda a cor do plasma temporariamente"
    ],
    certa: 0,
    exp: "A aglutinação bloqueia vasos sanguíneos e pode levar à falha de órgãos e a reações graves ou fatais."
  },
  {
    q: "Quando ocorre a Doença Hemolítica do Recém-Nascido (DHRN) ligada ao fator Rh?",
    opcoes: [
      "Quando uma mãe Rh- tem um filho Rh+ e pode desenvolver anticorpos anti-Rh que atacam as hemácias do bebê",
      "Quando ambos os pais são Rh- e não há exposição a antígeno Rh",
      "Apenas quando o bebê nasce antes do tempo sem qualquer incompatibilidade"
    ],
    certa: 0,
    exp: "A DHRN ocorre quando uma mãe Rh- é exposta ao sangue Rh+ do bebê e produz anticorpos anti-Rh que podem atacar as hemácias em gestações futuras."
  },
  {
    q: "Em quais momentos o sangue do bebê pode entrar na circulação da mãe segundo o material?",
    opcoes: [
      "Durante o parto, abortos espontâneos ou procedimentos médicos invasivos",
      "Apenas durante a respiração normal no primeiro trimestre",
      "Somente após o desmame"
    ],
    certa: 0,
    exp: "O material cita o parto, abortos espontâneos ou procedimentos médicos invasivos como situações em que o sangue fetal pode alcançar a circulação materna."
  },
  {
    q: "Qual medida é indicada no material para prevenir a formação de anticorpos em mães Rh- após exposição ao sangue Rh+?",
    opcoes: [
      "Administração de imunoglobulina anti-D",
      "Transfusão de plaquetas sem tipagem",
      "Suspensão de qualquer exame pré-natal"
    ],
    certa: 0,
    exp: "A imunoglobulina anti-D é administrada a mães Rh- após exposição ao sangue Rh+ para prevenir a sensibilização e proteger gestações futuras."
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
