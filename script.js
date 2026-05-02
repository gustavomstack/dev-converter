// --- Seleção dos elementos do DOM ---
const formBinario = document.getElementById('form');             // Form conversor binário
const inputBinario = document.getElementById('input');
const outputBinario = document.getElementById('output');
const resultBinario = document.getElementById('result');
const submitBinario = document.getElementById('submit');

const formMoeda = document.getElementById('converter-form');     // Form conversor moedas
const valorMoeda = document.getElementById('valor');
const selectMoeda = document.getElementById('moeda');
const resultadoMoeda = document.getElementById('resultado');

// --- Funções auxiliares ---
function exibirMensagem(elemento, mensagem, tipo = 'info') {
  elemento.innerHTML = `<p class="${tipo}">${mensagem}</p>`;
  animateFadeIn(elemento);
}

function animateFadeIn(element) {
  element.classList.remove('fade-in');
  void element.offsetWidth;
  element.classList.add('fade-in');
}

function animateFadeOut(element) {
  element.classList.remove('fade-out');
  void element.offsetWidth;
  element.classList.add('fade-out');
}

function toggleVisibility(element, isVisible) {
  if (isVisible) {
    element.classList.remove('hidden');
    animateFadeIn(element);
  } else {
    animateFadeOut(element);
    setTimeout(() => {
      element.classList.add('hidden');
    }, 300);
  }
}

function resetForm(form) {
  form.reset();
  
  // Pega o elemento com a classe .result dentro do form
  const resultElement = form.querySelector('.result');
  if (resultElement) {
    // Corrige a string para ficar no formato correto
    resultElement.innerHTML = 'Pt-Br, EUR';
  }

  // Pega o elemento com a classe .output dentro do form
  const outputElement = form.querySelector('.output');
  
  // Se você quiser fazer algo com outputElement, adicione abaixo:
  // Exemplo:
  // if (outputElement) {
  //   outputElement.textContent = '';
  // }
}

function handleFormReset(event) {
  event.preventDefault();
  const form = event.target.closest('form');
  if (form) resetForm(form);
}

function addResetListener(form) {
  const resetButton = form.querySelector('button[type="reset"]');
  if (resetButton) {
    resetButton.addEventListener('click', handleFormReset);
  }
}

// --- Conversor Binário ---
if (formBinario && inputBinario && outputBinario && resultBinario && submitBinario) {
  formBinario.addEventListener('submit', (event) => {
    event.preventDefault();
    resultBinario.innerHTML = '';

    const valor = inputBinario.value.trim();

    if (!valor) {
      alert('Erro: Por favor, insira um valor para converter.');
      exibirMensagem(resultBinario, 'Por favor, insira um valor para converter.', 'error');
      inputBinario.focus();
      return;
    }

    const numero = parseFloat(valor);

    if (isNaN(numero)) {
      alert('Erro: Formato inválido.');
      exibirMensagem(resultBinario, 'Formato inválido. Insira um número válido.', 'error');
      inputBinario.focus();
      return;
    }

    if (numero < 0) {
      alert('Erro: Não é permitido número negativo.');
      exibirMensagem(resultBinario, 'Números negativos não são permitidos.', 'error');
      inputBinario.focus();
      return;
    }

    const binario = numero.toString(2);
    outputBinario.value = binario;
    exibirMensagem(resultBinario, `Binário: <strong>${binario}</strong>`, 'success');
  });

  submitBinario.addEventListener('click', () => {
    formBinario.dispatchEvent(new Event('submit'));
  });

  inputBinario.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      formBinario.dispatchEvent(new Event('submit'));
    }
  });

  const resetButton = formBinario.querySelector('button[type="reset"]');
  if (resetButton) {
    resetButton.addEventListener('click', () => {
      resultBinario.innerHTML = '';
      outputBinario.value = '';
    });
  }
} else {
  console.error('Elementos do formulário binário não encontrados.');
}

// --- Conversor de Moedas ---
if (formMoeda && valorMoeda && selectMoeda && resultadoMoeda) {
  const moedas = {
    dolar: { taxa: 5.25, codigo: 'USD' },
    euro:  { taxa: 6.00, codigo: 'EUR' },
    libra: { taxa: 7.00, codigo: 'GBP' }
  };

  formMoeda.addEventListener('submit', (event) => {
    event.preventDefault();
    resultadoMoeda.innerHTML = '';

    const valor = parseFloat(valorMoeda.value);

    if (isNaN(valor)) {
      alert("⚠️ Por favor, insira um número válido.");
      exibirMensagem(resultadoMoeda, "Por favor, insira um número válido.", 'error');
      valorMoeda.focus();
      return;
    }

    if (valor <= 0) {
      alert("⚠️ O valor precisa ser maior que zero.");
      exibirMensagem(resultadoMoeda, "O valor precisa ser maior que zero.", 'error');
      valorMoeda.focus();
      return;
    }

    const moedaSelecionada = selectMoeda.value;
    const { taxa, codigo } = moedas[moedaSelecionada];
    const convertido = valor * taxa;

    const formatado = convertido.toLocaleString('pt-BR', {
      style: 'currency',
      currency: codigo
    });

    resultadoMoeda.classList.remove('fade-in');
    void resultadoMoeda.offsetWidth;
    resultadoMoeda.classList.add('fade-in');

    exibirMensagem(resultadoMoeda, `💰 Resultado: ${formatado}`, 'success');
  });

  const resetButtonMoeda = formMoeda.querySelector('button[type="reset"]');
  if (resetButtonMoeda) {
    resetButtonMoeda.addEventListener('click', () => {
      resultadoMoeda.innerHTML = '';
      valorMoeda.value = '';
    });
  }
} else {
  console.error('Elementos do formulário de moedas não encontrados.');
}

// --- Inicialização ---
document.addEventListener('DOMContentLoaded', () => {
  if (resultadoMoeda) resultadoMoeda.classList.add('fade-in');
});

// --- Eventos Globais ---
window.addEventListener('error', (event) => {
  console.error('Erro global capturado:', event.message);
  if (resultBinario) {
    exibirMensagem(resultBinario, 'Ocorreu um erro inesperado. Tente novamente.', 'error');
  }
});

window.addEventListener('unhandledrejection', (event) => {
  console.error('Rejeição não tratada:', event.reason);
  if (resultBinario) {
    exibirMensagem(resultBinario, 'Ocorreu um erro inesperado. Tente novamente.', 'error');
  }
});

// --- Adiciona Listeners de Reset ---
addResetListener(formBinario);
addResetListener(formMoeda);
 
function selectcurrency() {
  // Verifica se os elementos existem e se não são nulos
  return selectMoeda && resultadoMoeda;
}

// Executa o código se a função retornar true
if (selectcurrency()) {
  // Adiciona um event listener de mudança ao selectMoeda
  selectMoeda.addEventListener('change', () => {
    // Limpa o conteúdo de resultadoMoeda
    resultadoMoeda.innerHTML = '';
  });
}
AnimationResult = document.querySelector('.result');

resultBinario.innerHTML = valueconverted => {
  // Verifica se o elemento existe antes de adicionar a classe
  if (AnimationResult) {
    AnimationResult.classList.add('fade-in');
    AnimationResult.innerHTML = valueconverted;
  }
}

inputBinario.value = value => {
  // Verifica se o elemento existe antes de adicionar a classe
  if (inputBinario) {
    inputBinario.classList.add('fade-in');
    inputBinario.value = value;
  }
}
function valueConverted(value) {
  // Seleciona o elemento, se não tiver sido definido antes
  const resultBinario = document.querySelector('.result-binario');

  if (resultBinario) {
    resultBinario.classList.add('fade-in');
    resultBinario.innerHTML = value;
  }
}


function valueFormatted(value) {
  // Verifica se o elemento existe antes de adicionar a classe
  if (resultadoMoeda) {
    resultadoMoeda.classList.add('fade-in');
    resultadoMoeda.innerHTML = value;
  }
}

function animateResult(resultElement) {
  return resultElement.animate({
    opacity: [0, 9],
    transform: ['translateY(60px)', 'translateY(30px)']
  }, {
    duration: 1900,
    fill: 'forwards'
  });
}
if (AnimationResult) {
  AnimationResult.classList.add('fade-in');
  AnimationResult.innerHTML = 'Pt-Br, EUR';
}
true ? animateFadeOut(AnimationResult) : animateFadeIn(AnimationResult);
false ? animateFadeIn(AnimationResult) : animateFadeOut(AnimationResult);
if (AnimationResult) {
  AnimationResult.classList.add('fade-in');
  AnimationResult.innerHTML = 'Pt-Br, EUR';
}
else {
  console.error('Elemento AnimationResult não encontrado.');
}

// Verifica se o elemento existe antes de adicionar a classe
// --- Fim do script ---