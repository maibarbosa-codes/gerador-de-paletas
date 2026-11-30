// Quantas cores a paleta tem
const QUANTIDADE_DE_CORES = 5;

// Pegando os elementos do HTML que vamos usar
const paleta = document.getElementById('paleta');
const botaoGerar = document.getElementById('gerar');
const aviso = document.getElementById('aviso');

// Gera uma cor aleatória no formato HEX, ex: "#A3F2C1"
function corAleatoria() {
  const caracteres = '0123456789ABCDEF';
  let cor = '#';
  for (let i = 0; i < 6; i++) {
    const indice = Math.floor(Math.random() * 16);
    cor += caracteres[indice];
  }
  return cor;
}

// Apaga a paleta atual e desenha uma nova
function gerarPaleta() {
  paleta.innerHTML = '';

  for (let i = 0; i < QUANTIDADE_DE_CORES; i++) {
    const cor = corAleatoria();

    // Cada cor é um botão, assim dá pra clicar e usar pelo teclado
    const bloco = document.createElement('button');
    bloco.className = 'cor';
    bloco.style.backgroundColor = cor;

    const codigo = document.createElement('span');
    codigo.className = 'codigo';
    codigo.textContent = cor;

    bloco.appendChild(codigo);
    bloco.addEventListener('click', () => copiarCor(cor));

    paleta.appendChild(bloco);
  }
}

// Copia o código da cor e mostra um aviso.
// writeText devolve uma Promise: .then roda se deu certo, .catch se o navegador bloqueou.
function copiarCor(cor) {
  navigator.clipboard.writeText(cor)
    .then(() => mostrarAviso(`${cor} copiada!`))
    .catch(() => mostrarAviso(`Não deu para copiar. O código é ${cor}`));
}

function mostrarAviso(texto) {
  aviso.textContent = texto;
  aviso.classList.add('visivel');
  setTimeout(() => aviso.classList.remove('visivel'), 1500);
}

// Gera uma paleta nova ao clicar no botão...
botaoGerar.addEventListener('click', gerarPaleta);

// ...ou ao apertar a barra de espaço
document.addEventListener('keydown', (evento) => {
  if (evento.code === 'Space') {
    evento.preventDefault(); // evita a página rolar
    gerarPaleta();
  }
});

// Gera a primeira paleta assim que a página abre
gerarPaleta();
