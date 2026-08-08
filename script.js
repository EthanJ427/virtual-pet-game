const TICK_MS = 5000;
const STORAGE_KEY = 'virtualPetState_v1';

function defaultState() {
  return {
    fullness: 80,
    happiness: 80,
    clean: 80,
    energy: 80,
    age: 0,
    score: 0,
    asleep: false,
    lastTs: Date.now(),
  };
}

let state = load();

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const s = JSON.parse(raw);
    const elapsedTicks = Math.min(50, Math.floor((Date.now() - s.lastTs) / TICK_MS));
    for (let i = 0; i < elapsedTicks; i++) applyTick(s);
    s.lastTs = Date.now();
    return s;
  } catch (e) {
    return defaultState();
  }
}

function save() {
  state.lastTs = Date.now();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function clamp(v) { return Math.max(0, Math.min(100, v)); }

function applyTick(s) {
  s.age += 1;
  if (s.asleep) {
    s.energy = clamp(s.energy + 8);
    s.fullness = clamp(s.fullness - 1);
    s.happiness = clamp(s.happiness - 1);
    s.clean = clamp(s.clean - 1);
  } else {
    s.fullness = clamp(s.fullness - 3);
    s.happiness = clamp(s.happiness - 2);
    s.clean = clamp(s.clean - 2);
    s.energy = clamp(s.energy - 1);
  }
  const avg = (s.fullness + s.happiness + s.clean + s.energy) / 4;
  if (avg >= 50) s.score += 1;
}

function getStage() {
  if (state.age < 3) return 0;      // 蛋
  if (state.age < 12) return 1;     // 幼年
  if (state.age < 28) return 2;     // 少年
  return 3;                          // 成年
}

const stageNames = ['蛋', '幼年期', '少年期', '成年期'];

function computeMood() {
  if (getStage() === 0) return '正在孵化中…';
  if (state.asleep) return '呼呼睡着了 zzz';
  if (state.fullness < 20) return '肚子好饿…快喂喂我吧';
  if (state.clean < 20) return '身上脏兮兮的，想洗澡';
  if (state.energy < 15) return '好累啊，想睡一觉';
  const avg = (state.fullness + state.happiness + state.clean + state.energy) / 4;
  if (avg >= 80) return '非常开心！最喜欢你了 ❤';
  if (avg >= 60) return '心情还不错～';
  if (avg >= 40) return '感觉有点无聊';
  return '需要好好照顾一下我啦';
}

function render() {
  const stage = getStage();
  document.getElementById('stageLabel').textContent = '阶段：' + stageNames[stage];
  document.getElementById('ageVal').textContent = state.age;
  document.getElementById('scoreVal').textContent = state.score;
  document.getElementById('moodText').textContent = computeMood();

  document.getElementById('barFullness').style.width = state.fullness + '%';
  document.getElementById('barHappiness').style.width = state.happiness + '%';
  document.getElementById('barClean').style.width = state.clean + '%';
  document.getElementById('barEnergy').style.width = state.energy + '%';

  const box = document.getElementById('stageBox');
  box.innerHTML = '';

  if (stage === 0) {
    const egg = document.createElement('div');
    egg.className = 'egg';
    box.appendChild(egg);
    return;
  }

  const pet = document.createElement('div');
  pet.className = 'pet stage-' + stage + (state.asleep ? ' sleeping' : '');
  pet.id = 'petBody';

  const eyeL = document.createElement('div'); eyeL.className = 'eye left';
  const eyeR = document.createElement('div'); eyeR.className = 'eye right';
  pet.appendChild(eyeL); pet.appendChild(eyeR);

  if (!state.asleep && state.happiness >= 50) {
    const cL = document.createElement('div'); cL.className = 'cheek left';
    const cR = document.createElement('div'); cR.className = 'cheek right';
    pet.appendChild(cL); pet.appendChild(cR);
  }

  const mouth = document.createElement('div');
  mouth.className = 'mouth' + (state.happiness < 40 && !state.asleep ? ' sad' : '');
  pet.appendChild(mouth);

  if (stage >= 2) {
    const bow = document.createElement('div');
    bow.className = 'bowtie';
    pet.appendChild(bow);
  }
  if (stage >= 3) {
    const crown = document.createElement('div');
    crown.className = 'crown';
    pet.appendChild(crown);
  }
  if (state.asleep) {
    const z = document.createElement('div');
    z.className = 'zzz';
    z.textContent = '💤';
    pet.appendChild(z);
  }

  box.appendChild(pet);
}

function bump() {
  const pet = document.getElementById('petBody');
  if (!pet) return;
  pet.classList.remove('bump');
  void pet.offsetWidth;
  pet.classList.add('bump');
}

function flashMood(msg) {
  document.getElementById('moodText').textContent = msg;
}

document.getElementById('btnFeed').addEventListener('click', () => {
  if (state.asleep) { flashMood('它正在睡觉，先别打扰啦'); return; }
  state.fullness = clamp(state.fullness + 25);
  state.happiness = clamp(state.happiness + 3);
  bump();
  save(); render();
});

document.getElementById('btnPlay').addEventListener('click', () => {
  if (state.asleep) { flashMood('它正在睡觉，先别打扰啦'); return; }
  if (state.energy < 10) { flashMood('太累了，玩不动啦，先让它睡一下吧'); return; }
  state.happiness = clamp(state.happiness + 20);
  state.fullness = clamp(state.fullness - 8);
  state.energy = clamp(state.energy - 12);
  state.clean = clamp(state.clean - 5);
  bump();
  save(); render();
});

document.getElementById('btnBathe').addEventListener('click', () => {
  if (state.asleep) { flashMood('它正在睡觉，先别打扰啦'); return; }
  state.clean = clamp(state.clean + 35);
  state.happiness = clamp(state.happiness - 2);
  bump();
  save(); render();
});

document.getElementById('btnSleep').addEventListener('click', (e) => {
  state.asleep = !state.asleep;
  e.target.closest('button').innerHTML = state.asleep ? '<span class="icon">⏰</span>叫醒' : '<span class="icon">😴</span>睡觉';
  save(); render();
});

document.getElementById('btnReset').addEventListener('click', () => {
  if (!confirm('确定要放弃当前宠物，重新开始吗？')) return;
  state = defaultState();
  document.getElementById('btnSleep').innerHTML = '<span class="icon">😴</span>睡觉';
  save(); render();
});

// init sleep button label on load
if (state.asleep) {
  document.getElementById('btnSleep').innerHTML = '<span class="icon">⏰</span>叫醒';
}

setInterval(() => {
  applyTick(state);
  save();
  render();
}, TICK_MS);

render();
