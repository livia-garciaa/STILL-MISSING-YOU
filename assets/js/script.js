// Horários das legendas deste trecho.
// A página exibe as legendas; o áudio não faz parte deste projeto.
// A tradução é exibida sem a interjeição inicial.
const cues = [
    { start: 2990, end: 8320, text: "Meu coração ainda sente sua falta." },
    { start: 14590, end: 22200, text: "Rezo para que você e eu possamos voltar." },
    { start: 22250, end: 31380, text: "Aos dias em que nós dois estávamos próximos, quero te abraçar." },
    { start: 31430, end: 34140, text: "Para não deixar você partir." },
    { start: 34190, end: 35800, text: "Onde você está?" },
    { start: 35850, end: 38980, text: "Você está neste mundo?" },
    { start: 39030, end: 43780, text: "Ou em alguma estrela distante?" },
    { start: 43830, end: 48560, text: "Quantos milhões de anos-luz terei que percorrer?" },
    { start: 48610, end: 52580, text: "Eu irei atrás de você até te encontrar." },
    { start: 52630, end: 58180, text: "Onde devo procurar você? Estou com saudade." },
    { start: 58230, end: 63000, text: "Há alguém esperando para te encontrar." },
    { start: 63050, end: 67400, text: "Não importa quanto tempo leve, mesmo que a distância seja imensa." },
    { start: 67450, end: 71820, text: "Mas um dia teremos que nos encontrar." },
    { start: 71870, end: 77360, text: "Quantos anos-luz precisarei percorrer para chegar até você?" },
    { start: 77410, end: 82180, text: "Acredito que o amor nos levará a nos encontrar." },
    { start: 82230, end: 86560, text: "No lugar onde um coração encontra sua outra metade," },
    { start: 86610, end: 90980, text: "nós nos encontraremos novamente." },
    { start: 91030, end: 96540, text: "Seja o que for que eu e você tenhamos que enfrentar amanhã," },
    { start: 96590, end: 101360, text: "ainda tenho certeza de que, se existe amor, existe esperança." },
    { start: 101410, end: 105960, text: "Mesmo que estejamos muito distantes, o amor em meu coração" },
    { start: 106010, end: 112600, text: "nos guiará de volta para nos encontrarmos." },
    { start: 112650, end: 118180, text: "Onde devo procurar você? Estou com saudade." },
    { start: 118230, end: 123000, text: "Há alguém esperando para te encontrar." },
    { start: 123050, end: 127400, text: "Não importa quanto tempo leve, mesmo que a distância seja imensa." },
    { start: 127450, end: 131980, text: "Mas um dia teremos que nos encontrar." },
    { start: 132030, end: 137360, text: "Quantos anos-luz precisarei percorrer para chegar até você?" },
    { start: 137410, end: 142580, text: "Acredito que o amor nos levará a nos encontrar." },
    { start: 142630, end: 146560, text: "No lugar onde um coração encontra sua outra metade," },
    { start: 146610, end: 156880, text: "nós nos encontraremos novamente algum dia." },
    { start: 168590, end: 174060, text: "Meu coração ainda sente sua falta." }
];
const lyric = document.getElementById('lyric');
const startHint = document.getElementById('startHint');
let eventTimers = [];
let running = false;
let sequenceStart = 0;
function clearSequenceTimers() {
    eventTimers.forEach(timerId => clearTimeout(timerId));
    eventTimers = [];
}
function revealWords(text, cueDurationMs) {
    lyric.replaceChildren();
    const words = text.trim().split(/\s+/);
    const count = words.length;
    // Revelação mais calma: cada palavra aparece inteira, com uma cascata suave.
    // A duração é calculada a partir do próprio cue para concluir antes da próxima frase.
    const revealWindow = Math.min(1700, Math.max(300, cueDurationMs * 0.46));
    const wordDuration = Math.min(1050, Math.max(700, cueDurationMs * 0.38));
    const weights = words.map((word, i) => {
        const lengthWeight = 0.82 + Math.min(word.length, 12) * 0.035;
        const rhythm = [0.96, 1.04, 0.99, 1.07, 0.93][i % 5];
        return lengthWeight * rhythm;
    });
    const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
    let elapsedWeight = 0;
    words.forEach((word, index) => {
        const span = document.createElement('span');
        span.className = 'lyric-word';
        span.textContent = word;
        const delay = count <= 1 ? 0 : (elapsedWeight / totalWeight) * revealWindow;
        span.style.animationDelay = `${Math.round(delay)}ms`;
        span.style.animationDuration = `${Math.round(wordDuration)}ms`;
        span.style.marginRight = index === count - 1 ? '0' : '.24em';
        lyric.appendChild(span);
        elapsedWeight += weights[index];
    });
}
function showCue(cue) {
    if (!running)
        return;
    lyric.classList.remove('show');
    lyric.replaceChildren();
    // Reflow garante que a transição suave também aconteça entre frases próximas.
    void lyric.offsetWidth;
    lyric.classList.add('show');
    revealWords(cue.text, cue.end - cue.start);
}
function hideCue() {
    if (!running)
        return;
    lyric.classList.remove('show');
}
function scheduleSequence() {
    sequenceStart = performance.now();
    cues.forEach(cue => {
        const startDelay = Math.max(0, cue.start - (performance.now() - sequenceStart));
        eventTimers.push(setTimeout(() => showCue(cue), startDelay));
        const endDelay = Math.max(0, cue.end - (performance.now() - sequenceStart));
        eventTimers.push(setTimeout(hideCue, endDelay));
    });
    const finalEnd = cues[cues.length - 1].end;
    const finishDelay = Math.max(0, finalEnd - (performance.now() - sequenceStart));
    eventTimers.push(setTimeout(finishSequence, finishDelay + 100));
}
function startSequence() {
    if (running)
        return;
    clearSequenceTimers();
    running = true;
    document.body.classList.add('playing');
    lyric.classList.remove('show');
    lyric.replaceChildren();
    scheduleSequence();
}
function finishSequence() {
    clearSequenceTimers();
    running = false;
    document.body.classList.remove('playing');
    lyric.classList.remove('show');
}
// A pessoa pode iniciar pelo botão, tocando na página ou usando Espaço.
startHint.addEventListener('click', startSequence);
document.addEventListener('pointerdown', event => {
    if (running || event.target.closest('a, button, input, textarea, select'))
        return;
    startSequence();
}, { passive: true });
document.addEventListener('keydown', event => {
    if (event.code !== 'Space' || event.repeat)
        return;
    if (event.target.closest('a, button, input, textarea, select'))
        return;
    event.preventDefault();
    startSequence();
});
// Pequeno campo de estrelas com posições estáveis a cada carregamento.
const stars = document.getElementById('stars');
let seed = 2324;
function random() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
for (let i = 0; i < 145; i++) {
    const star = document.createElement('span');
    star.className = 'star' + (i % 13 === 0 ? ' large' : '');
    star.style.left = (random() * 100) + '%';
    star.style.top = (random() * 100) + '%';
    star.style.setProperty('--opacity', (0.28 + random() * 0.65).toFixed(2));
    star.style.setProperty('--twinkle', (2.2 + random() * 4.8).toFixed(2) + 's');
    star.style.setProperty('--delay', (-random() * 5).toFixed(2) + 's');
    stars.appendChild(star);
}
// Barras decorativas do visualizador.
const wave = document.getElementById('wave');
for (let i = 0; i < 67; i++) {
    const bar = document.createElement('span');
    bar.className = 'bar';
    const h = 4 + Math.abs(Math.sin(i * 1.71) * Math.cos(i * .37)) * 27;
    bar.style.setProperty('--h', `${h}px`);
    bar.style.setProperty('--speed', `${.32 + (i % 7) * .1}s`);
    bar.style.setProperty('--delay', `${(i % 13) * -.07}s`);
    wave.appendChild(bar);
}
// Sem início automático: aguarda Espaço, clique ou toque na tela.
