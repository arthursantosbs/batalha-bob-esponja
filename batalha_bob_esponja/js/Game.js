

const MONSTER_EMOJIS = {
  plankton:  { normal: "👁️",  hurt: "😵" },
  sandy:     { normal: "🐿️", hurt: "😫" },
  squidward: { normal: "🦑",  hurt: "😩" },
  larry:     { normal: "🦞",  hurt: "😖" },
};
const MONSTER_KEYS = ["plankton", "sandy", "squidward", "larry"];

const PLAYER_EMOJI_NORMAL = "🧽";
const PLAYER_EMOJI_HURT   = "😵‍💫";

let player;
let monsters;

function initGame() {
  Player.reset();
  player   = Player.getInstance();
  monsters = MONSTER_KEYS.map(t => MonsterFactory.create(t));
}

function pct(cur, max) { return Math.round(cur / max * 100); }

function barColor(p) {
  return p > 50 ? "bar-green" : p > 25 ? "bar-yellow" : "bar-red";
}

function addLog(msg, cls) {
  const log = document.getElementById("log");
  const p   = document.createElement("p");
  p.className   = cls;
  p.textContent = msg;
  log.prepend(p);
}

function animEl(id, cls) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add(cls);
  setTimeout(() => el.classList.remove(cls), 360);
}

function swapPlayerEmoji(hurtEmoji, duration) {
  const el = document.getElementById("player-img");
  el.textContent = hurtEmoji;
  setTimeout(() => { el.textContent = PLAYER_EMOJI_NORMAL; }, duration);
}

function swapMonsterEmoji(i, duration) {
  const el  = document.getElementById("mimg" + i);
  if (!el) return;
  const key = MONSTER_KEYS[i];
  el.textContent = MONSTER_EMOJIS[key].hurt;
  el.classList.add("suffering");
  setTimeout(() => {
    el.textContent = MONSTER_EMOJIS[key].normal;
    el.classList.remove("suffering");
  }, duration);
}

function renderMonsters() {
  const row = document.getElementById("monsters-row");
  row.innerHTML = "";

  monsters.forEach((m, i) => {
    const p    = pct(m.hp, m.maxHp);
    const dead = !m.isAlive();

    const card = document.createElement("div");
    card.className = "monster-card" + (dead ? " dead" : "");
    card.id = "mcard" + i;

    card.innerHTML = `
      <div class="monster-name">${m.name}</div>
      <div class="monster-img" id="mimg${i}">${m.emoji}</div>
      <div class="monster-stats">
        Energia: ${m.maxHp} &nbsp;|&nbsp; Força: ${m.strength}
      </div>
      <div class="bar-wrap">
        <div class="bar-fill ${barColor(p)}" id="mbar${i}" style="width:${p}%"></div>
      </div>
      <div class="hp-label" id="mhp${i}">${m.hp} / ${m.maxHp}</div>
      <div class="btn-row">
        <button class="btn-attack"  onclick="playerAttacks(${i})">Atacar</button>
        <button class="btn-receive" onclick="monsterAttacks(${i})">Receber ataque</button>
      </div>
    `;
    row.appendChild(card);
  });
}

function updateMonsterUI(i) {
  const m   = monsters[i];
  const p   = pct(m.hp, m.maxHp);
  const bar = document.getElementById("mbar" + i);
  bar.style.width = p + "%";
  bar.className   = "bar-fill " + barColor(p);
  document.getElementById("mhp" + i).textContent = `${m.hp} / ${m.maxHp}`;
  if (!m.isAlive()) document.getElementById("mcard" + i).classList.add("dead");
}

function updatePlayerUI() {
  const p   = pct(player.hp, player.maxHp);
  const bar = document.getElementById("player-bar");
  document.getElementById("player-hp-text").textContent = `Vida: ${player.hp} / ${player.maxHp}`;
  bar.style.width      = p + "%";
  bar.style.background = p > 50 ? "#22c55e" : p > 25 ? "#f59e0b" : "#ef4444";
}

function playerAttacks(i) {
  if (!player.isAlive()) return;
  const m = monsters[i];
  m.takeDamage(player.attackPower);
  animEl("player-img", "jump");
  animEl("mimg" + i, "shake");
  swapMonsterEmoji(i, 500);
  playMonsterHurtSound();
  updateMonsterUI(i);

  if (!m.isAlive()) {
    addLog(`Bob derrotou ${m.name}! Missão cumprida!`, "log-ok");
    checkWin();
  } else {
    addLog(`Bob atacou ${m.name} causando ${player.attackPower} de dano!`, "log-ok");
  }
}

function monsterAttacks(i) {
  if (!player.isAlive()) return;
  const m = monsters[i];
  if (!m.isAlive()) return;
  player.takeDamage(m.strength);
  animEl("player-img", "hurt");
  animEl("mimg" + i, "jump");
  playHurtSound();
  swapPlayerEmoji(PLAYER_EMOJI_HURT, 600);
  updatePlayerUI();
  addLog(`${m.name} grita: "${m.scream}" e causa ${m.strength} de dano!`, "log-warn");

  if (!player.isAlive()) {
    addLog("Bob Esponja foi derrotado! Game over!", "log-danger");
    checkLose();
  }
}

function showOverlay(icon, title, msg) {
  document.getElementById("main").style.display = "none";
  const ov = document.getElementById("overlay");
  ov.classList.add("show");
  document.getElementById("overlay-icon").textContent  = icon;
  document.getElementById("overlay-title").textContent = title;
  document.getElementById("overlay-msg").textContent   = msg;
}

function checkWin() {
  if (monsters.every(m => !m.isAlive())) {
    setTimeout(() =>
      showOverlay("🏆", "Vitória de Bob Esponja!",
        "Todos os vilões foram derrotados! O Fundo do Mar está salvo!"), 400);
  }
}

function checkLose() {
  setTimeout(() =>
    showOverlay("💀", "Bob Esponja foi derrotado!",
      "Os vilões venceram desta vez... Tente novamente!"), 400);
}

function restart() {
  document.getElementById("main").style.display = "block";
  document.getElementById("overlay").classList.remove("show");
  document.getElementById("log").innerHTML =
    '<p class="log-info">Nova batalha começando! Boa sorte, Bob!</p>';
  initGame();
  renderMonsters();
  updatePlayerUI();
}

initGame();
renderMonsters();
updatePlayerUI();
