// percentual do peso total dos peixes dado como ração por dia
const PERCENTUAL_RACAO = {
  traira: 0.03,
  tilapia: 0.03,
  tambaqui: 0.025,
  pacu: 0.025,
  lambari: 0.04,
  cara: 0.03
};

// nomes para exibir no resultado
const NOME_ESPECIE = {
  traira: "Traíra",
  tilapia: "Tilápia",
  tambaqui: "Tambaqui",
  pacu: "Pacu",
  lambari: "Lambari",
  cara: "Acará"
};

// limites aceitos 
const MAX_QUANTIDADE = 100000;  // peixes
const MAX_PESO = 50000;         // gramas (50 kg)

// elementos
const form = document.getElementById("form-racao");
const resultado = document.getElementById("resultado");

/**
 * erro de validação com o nome do campo, para mostrar a mensagem
 * no lugar certo da página.
 */
class ErroValidacao extends Error {
  constructor(campo, mensagem) {
    super(mensagem);
    this.name = "ErroValidacao";
    this.campo = campo;
  }
}

/**
 * converte o texto de um campo numérico em número
 * aceita vírgula como separador decimal (ex.: "2,5")
 * lança ErroValidacao se o campo estiver vazio ou não for número
 */
function lerNumero(campo, texto, rotulo) {
  const limpo = String(texto).trim().replace(",", ".");
  if (limpo === "") {
    throw new ErroValidacao(campo, `Preencha ${rotulo}.`);
  }
  const numero = Number(limpo);
  if (!Number.isFinite(numero)) {
    throw new ErroValidacao(campo, `Informe ${rotulo} usando apenas números.`);
  }
  return numero;
}

/**
 * lê e valida todos os campos. Retorna os dados já tratados.
 */
function validarDados() {
  const especie = form.especie.value;
  if (especie === "" || !(especie in PERCENTUAL_RACAO)) {
    throw new ErroValidacao("especie", "Escolha uma espécie da lista.");
  }

  const quantidade = lerNumero("quantidade", form.quantidade.value, "a quantidade de peixes");
  if (!Number.isInteger(quantidade)) {
    throw new ErroValidacao("quantidade", "A quantidade deve ser um número inteiro, sem casas decimais.");
  }
  if (quantidade <= 0) {
    throw new ErroValidacao("quantidade", "A quantidade deve ser maior que zero.");
  }
  if (quantidade > MAX_QUANTIDADE) {
    throw new ErroValidacao("quantidade", `A quantidade máxima é ${MAX_QUANTIDADE.toLocaleString("pt-BR")} peixes.`);
  }

  const peso = lerNumero("peso", form.peso.value, "o peso médio");
  if (peso <= 0) {
    throw new ErroValidacao("peso", "O peso médio deve ser maior que zero.");
  }
  if (peso > MAX_PESO) {
    throw new ErroValidacao("peso", `O peso médio máximo é ${MAX_PESO.toLocaleString("pt-BR")} g.`);
  }

  return { especie, quantidade, peso };
}

/**
 * biomassa = quantidade x peso; ração = biomassa x percentual.
 */
function calcular({ especie, quantidade, peso }) {
  const biomassaKg = (quantidade * peso) / 1000;
  const racaoDiariaKg = biomassaKg * PERCENTUAL_RACAO[especie];
  return {
    biomassaKg,
    racaoDiariaKg,
    racaoMensalKg: racaoDiariaKg * 30
  };
}

/** limpa mensagens de erro e bordas vermelhas de envios anteriores. */
function limparErros() {
  document.querySelectorAll(".erro").forEach(p => (p.textContent = ""));
  document.querySelectorAll(".invalido").forEach(el => el.classList.remove("invalido"));
}

/** mostra a mensagem de erro */
function mostrarErro(campo, mensagem) {
  document.getElementById(`erro-${campo}`).textContent = mensagem;
  form[campo].classList.add("invalido");
  form[campo].focus();
}

/** formata número em pt, com 2 casas decimais. */
function formatar(valor) {
  return valor.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/** escreve o resultado na página. */
function mostrarResultado(dados, calculo) {
  const percentual = (PERCENTUAL_RACAO[dados.especie] * 100).toString().replace(".", ",");
  resultado.hidden = false;
  resultado.style.borderLeftColor = "";
  resultado.innerHTML = `
    <h3>Resultado para ${NOME_ESPECIE[dados.especie]}</h3>
    <p>Peso total dos peixes: <strong>${formatar(calculo.biomassaKg)} kg</strong></p>
    <p>Ração por dia: <strong>${formatar(calculo.racaoDiariaKg)} kg</strong></p>
    <p>Ração em 30 dias: <strong>${formatar(calculo.racaoMensalKg)} kg</strong></p>
    <p class="nota">Estimativa didática: ${percentual}% do peso total por dia.</p>
  `;
}

// tratamento do envio do formulário
form.addEventListener("submit", function (evento) {
  evento.preventDefault();   // impede o recarregamento da página
  limparErros();
  resultado.hidden = true;

  try {
    const dados = validarDados();
    const calculo = calcular(dados);
    mostrarResultado(dados, calculo);
  } catch (erro) {
    if (erro instanceof ErroValidacao) {
      // erro esperado: o usuário digitou algo inválido
      mostrarErro(erro.campo, erro.message);
    } else {
      // erro inesperado: avisa na página e registra no console
      console.error(erro);
      resultado.hidden = false;
      resultado.style.borderLeftColor = "#b3261e";
      resultado.textContent = "Ocorreu um erro inesperado. Recarregue a página e tente de novo.";
    }
  }
});
