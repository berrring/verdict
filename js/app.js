import { evaluateIdea, PRESETS } from './analyzer.js';
import { drawRadar } from './radar.js';

const input = document.getElementById('ideaInput');
const feed = document.getElementById('debateFeed');
const strip = document.getElementById('verdictStrip');
const expList = document.getElementById('expList');
const presetsEl = document.getElementById('presets');
let timers = [];

function runDebate() {
  timers.forEach(clearTimeout); timers = [];
  const idea = input.value.trim() || PRESETS[0].text;
  const res = evaluateIdea(idea);

  strip.innerHTML = `
    <div class="score-box">${res.score}</div>
    <div>
      <div style="font-weight:800;font-size:14px">RISK-ADJUSTED SCORE</div>
      <div style="font-size:13px;color:#525252">${idea.slice(0, 120)}${idea.length > 120 ? '…' : ''}</div>
    </div>
    <div class="verdict-badge ${res.badgeCls}">${res.label}</div>`;

  drawRadar(document.getElementById('radarCanvas'), res.axes);
  expList.innerHTML = res.experiments.map((e) => `<li>${e}</li>`).join('');
  feed.innerHTML = '';

  res.rounds.forEach(([role, title, body], i) => {
    const id = setTimeout(() => {
      const card = document.createElement('article');
      card.className = `msg ${role}`;
      card.innerHTML = `<div class="msg-head"><span>${title}</span><span>#${i + 1}</span></div><p>${body}</p>`;
      feed.append(card);
    }, i * 160);
    timers.push(id);
  });
}

PRESETS.forEach((p, idx) => {
  const b = document.createElement('button');
  b.className = `preset-btn${idx === 2 ? ' active' : ''}`;
  b.textContent = p.label;
  b.onclick = () => {
    presetsEl.querySelectorAll('.preset-btn').forEach((x) => x.classList.remove('active'));
    b.classList.add('active');
    input.value = p.text;
    runDebate();
  };
  presetsEl.append(b);
});

input.value = PRESETS[2].text;
input.addEventListener('keydown', (e) => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') runDebate(); });
document.getElementById('runBtn').onclick = runDebate;
runDebate();
