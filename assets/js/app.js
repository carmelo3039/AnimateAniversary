// Criar estrelas
const starsContainer = document.getElementById('stars');
for (let i = 0; i < 100; i++) {
  const star = document.createElement('div');
  star.className = 'star';
  const size = Math.random() * 3 + 1;
  star.style.width = size + 'px';
  star.style.height = size + 'px';
  star.style.left = Math.random() * 100 + '%';
  star.style.top = Math.random() * 100 + '%';
  star.style.animationDelay = Math.random() * 3 + 's';
  starsContainer.appendChild(star);
}

// Criar confetes
const cores = [
  '#ff006e',
  '#ffbe0b',
  '#fb5607',
  '#8338ec',
  '#3a86ff',
  '#FFD700',
  '#00f5ff',
  '#ff4081',
];
function criarConfete() {
  const confete = document.createElement('div');
  confete.className = 'confete';
  confete.style.left = Math.random() * 100 + '%';
  confete.style.background = cores[Math.floor(Math.random() * cores.length)];
  confete.style.animationDuration = Math.random() * 3 + 2 + 's';
  confete.style.width = Math.random() * 10 + 5 + 'px';
  confete.style.height = Math.random() * 10 + 5 + 'px';
  if (Math.random() > 0.5) confete.style.borderRadius = '50%';
  document.body.appendChild(confete);
  setTimeout(() => confete.remove(), 5000);
}
setInterval(criarConfete, 200);

// Criar balões
const emojisBaloes = ['🎈', '🎈', '🎈', '🎀', '🌟', '💖'];
function criarBalao() {
  const balao = document.createElement('div');
  balao.className = 'baloes';
  balao.textContent =
    emojisBaloes[Math.floor(Math.random() * emojisBaloes.length)];
  balao.style.left = Math.random() * 100 + '%';
  balao.style.animationDuration = Math.random() * 5 + 8 + 's';
  document.body.appendChild(balao);
  setTimeout(() => balao.remove(), 13000);
}
setInterval(criarBalao, 1500);

// ============ MÚSICA DE TECLADO ============
let audioContext;
let musicaTocando = false;
let intervalId;

// Melodia de "Parabéns pra Você"
const melodia = [
  // Frequências em Hz (Dó=261.63, Ré=293.66, Mi=329.63, Fá=349.23, Sol=392, Lá=440, Si=493.88)
  { freq: 261.63, dur: 0.4 },
  { freq: 261.63, dur: 0.2 },
  { freq: 293.66, dur: 0.6 },
  { freq: 261.63, dur: 0.6 },
  { freq: 349.23, dur: 0.6 },
  { freq: 329.63, dur: 1.2 },
  { freq: 261.63, dur: 0.4 },
  { freq: 261.63, dur: 0.2 },
  { freq: 293.66, dur: 0.6 },
  { freq: 261.63, dur: 0.6 },
  { freq: 392.0, dur: 0.6 },
  { freq: 349.23, dur: 1.2 },
  { freq: 261.63, dur: 0.4 },
  { freq: 261.63, dur: 0.2 },
  { freq: 523.25, dur: 0.6 },
  { freq: 440.0, dur: 0.6 },
  { freq: 349.23, dur: 0.6 },
  { freq: 329.63, dur: 0.6 },
  { freq: 293.66, dur: 1.2 },
  { freq: 466.16, dur: 0.4 },
  { freq: 466.16, dur: 0.2 },
  { freq: 440.0, dur: 0.6 },
  { freq: 349.23, dur: 0.6 },
  { freq: 392.0, dur: 0.6 },
  { freq: 349.23, dur: 1.2 },
];

function tocarNota(freq, duracao, tempo) {
  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();

  // Som de teclado/piano
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, audioContext.currentTime + tempo);

  // Envelope ADSR para soar como piano
  gain.gain.setValueAtTime(0, audioContext.currentTime + tempo);
  gain.gain.linearRampToValueAtTime(
    0.3,
    audioContext.currentTime + tempo + 0.02,
  );
  gain.gain.exponentialRampToValueAtTime(
    0.15,
    audioContext.currentTime + tempo + 0.1,
  );
  gain.gain.exponentialRampToValueAtTime(
    0.001,
    audioContext.currentTime + tempo + duracao,
  );

  osc.connect(gain);
  gain.connect(audioContext.destination);

  osc.start(audioContext.currentTime + tempo);
  osc.stop(audioContext.currentTime + tempo + duracao);
}

function tocarMelodia() {
  let tempo = 0;
  melodia.forEach((nota) => {
    tocarNota(nota.freq, nota.dur, tempo);
    tempo += nota.dur;
  });
  return tempo;
}

function tocarMusica() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }

  if (!musicaTocando) {
    musicaTocando = true;
    const btn = document.querySelector('.btn-musica');
    btn.innerHTML = '🔇 Parar Música';

    const duracaoTotal = tocarMelodia();
    intervalId = setInterval(
      () => {
        tocarMelodia();
      },
      duracaoTotal * 1000 + 1000,
    );
  } else {
    musicaTocando = false;
    clearInterval(intervalId);
    audioContext.close();
    audioContext = null;
    const btn = document.querySelector('.btn-musica');
    btn.innerHTML = '🎹 Tocar Música';
  }
}
