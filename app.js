// === 1. AUDIO SYNTHESIS ENGINE (Web Audio API) ===
class SoundEngine {
  constructor() {
    this.ctx = null;
  }

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Soft UI click chirp
  playBip() {
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, this.ctx.currentTime);
    gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 0.08);
  }

  // Pop sound for adding task
  playPop() {
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(200, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(800, this.ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.12);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 0.12);
  }

  // Task complete sound (cheerful scale)
  playSuccess() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const notes = [329.63, 392.00, 523.25, 659.25]; // E4, G4, C5, E5 (C Major Chord)
    
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.06);
      gain.gain.setValueAtTime(0.1, now + idx * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.25);
      
      osc.start(now + idx * 0.06);
      osc.stop(now + idx * 0.06 + 0.25);
    });
  }

  // Delete task sound
  playDelete() {
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(300, this.ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(100, this.ctx.currentTime + 0.18);
    
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(500, this.ctx.currentTime);
    
    osc.disconnect(gain);
    osc.connect(filter);
    filter.connect(gain);
    
    gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.18);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 0.2);
  }

  // Nibble/Eat sound for feeding
  playEat() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    // Two rapid crunchy pops
    [0, 0.08, 0.16].forEach((delay) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(150, now + delay);
      osc.frequency.exponentialRampToValueAtTime(50, now + delay + 0.05);
      gain.gain.setValueAtTime(0.15, now + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.05);
      
      osc.start(now + delay);
      osc.stop(now + delay + 0.06);
    });
  }

  // Retro level up fanfare
  playLevelUp() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const notes = [261.63, 329.63, 392.00, 523.25, 392.00, 523.25, 659.25]; // C4, E4, G4, C5, G4, C5, E5
    
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      gain.gain.setValueAtTime(0.08, now + idx * 0.08);
      
      if (idx === notes.length - 1) {
        gain.gain.setValueAtTime(0.08, now + idx * 0.08 + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.5);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.55);
      } else {
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.1);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.12);
      }
    });
  }

  // Error buzz
  playError() {
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(120, this.ctx.currentTime);
    gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.25);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 0.25);
  }
}

const sound = new SoundEngine();

// === 2. STATE CONFIG ===
const state = {
  todos: [],
  pet: {
    level: 1,
    xp: 0,
    nextXp: 100,
    snacks: 0
  },
  streak: 0,
  lastActiveDate: "", // Format: YYYY-MM-DD
  activeTab: "once"  // 'once' or 'daily'
};

const ACCESSORY_UNLOCKS = {
  2: { id: "pet-ribbon", name: "🎀 이쁜 리본", elementId: "pet-ribbon" },
  3: { id: "pet-glasses", name: "👓 똑똑 안경", elementId: "pet-glasses" },
  4: { id: "pet-hat", name: "🎓 박사님 학사모", elementId: "pet-hat" },
  5: { id: "pet-crown", name: "👑 임금님 왕관", elementId: "pet-crown" }
};

const MONGI_QUOTES = [
  "할 일을 열심히 해서 나한테 🍪간식을 줘, 몽! 🐹",
  "간식을 먹으면 내가 더 무럭무럭 자란다구!",
  "매일 반복되는 투두를 완수하면 성공 불꽃(🔥)이 커져!",
  "쓰담쓰담 몽몽이! 오늘도 파이팅이다 몽! 💕",
  "레벨업하면 멋진 모자나 안경을 쓸 수 있어!",
  "할 일을 미루지 않는 네가 정말 자랑스러워! 🌟",
  "몽이와 함께 계획적인 하루를 살자!"
];

// Formatting helper
function getTodayString() {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getYesterdayString() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// === 3. STORAGE & RESTART / RESET LOGIC ===
function loadState() {
  const savedState = localStorage.getItem("pet_todo_state");
  const savedTodos = localStorage.getItem("pet_todo_todos");
  
  if (savedState) {
    try {
      const parsed = JSON.parse(savedState);
      state.pet = parsed.pet || state.pet;
      state.streak = parsed.streak !== undefined ? parsed.streak : state.streak;
      state.lastActiveDate = parsed.lastActiveDate || "";
    } catch(e) {
      console.error("Error parsing pet_todo_state", e);
    }
  }
  
  if (savedTodos) {
    try {
      state.todos = JSON.parse(savedTodos);
    } catch(e) {
      console.error("Error parsing pet_todo_todos", e);
    }
  }
}

function saveState() {
  localStorage.setItem("pet_todo_state", JSON.stringify({
    pet: state.pet,
    streak: state.streak,
    lastActiveDate: state.lastActiveDate
  }));
  localStorage.setItem("pet_todo_todos", JSON.stringify(state.todos));
}

// Check Daily Reset
function checkDailyReset() {
  const today = getTodayString();
  const yesterday = getYesterdayString();
  
  if (!state.lastActiveDate) {
    // First run initialization
    state.lastActiveDate = today;
    saveState();
    return;
  }
  
  if (state.lastActiveDate !== today) {
    // A new day has dawned!
    
    // 1. Calculate Streak rules
    // Yesterday's tasks
    const yesterdayTasks = state.todos.filter(t => {
      // If task was created before or during yesterday
      return t.createdDate <= yesterday;
    });
    
    if (yesterdayTasks.length > 0) {
      const allCompleted = yesterdayTasks.every(t => t.completed);
      if (allCompleted) {
        state.streak++;
        setPetSpeech(`좋은 아침! 어제 할 일을 전부 다 완료해서 불꽃 스트리크가 이어졌어! 🔥 +1`);
      } else {
        state.streak = 0;
        setPetSpeech(`앗... 어제 끝내지 못한 할 일이 있어서 성공 불꽃이 꺼졌어. 오늘 다시 힘내자! 😿`);
      }
    } else {
      // No tasks yesterday -> maintain streak as is
      setPetSpeech(`새로운 하루가 시작됐다 몽! 오늘의 할 일도 신나게 채워보자! ☀️`);
    }

    // 2. Clear completed one-time tasks
    state.todos = state.todos.filter(t => !(t.type === 'once' && t.completed));
    
    // 3. Reset daily routines to completed = false
    state.todos.forEach(t => {
      if (t.type === 'daily') {
        t.completed = false;
      }
    });
    
    state.lastActiveDate = today;
    saveState();
    updateUI();
  }
}

// === 4. PET ANIMATION & ACC UNLOCK ===
function updatePetAppearance() {
  const lvl = state.pet.level;
  
  // Hide all accessories first
  document.getElementById("pet-ribbon").style.display = "none";
  document.getElementById("pet-glasses").style.display = "none";
  document.getElementById("pet-hat").style.display = "none";
  document.getElementById("pet-crown").style.display = "none";
  
  // Unlock progressively based on level
  if (lvl >= 2) document.getElementById("pet-ribbon").style.display = "block";
  if (lvl >= 3) document.getElementById("pet-glasses").style.display = "block";
  if (lvl >= 4) document.getElementById("pet-hat").style.display = "block";
  if (lvl >= 5) document.getElementById("pet-crown").style.display = "block";
}

function setPetSpeech(text) {
  const bubble = document.getElementById("pet-bubble");
  bubble.textContent = text;
  
  // Re-trigger animation
  bubble.parentElement.classList.remove("card-pop");
  void bubble.offsetWidth;
  bubble.parentElement.style.animation = "popIn 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards";
}

function triggerPetLevelUp() {
  sound.playLevelUp();
  const lvl = state.pet.level;
  
  // Set Level Up modal contents
  document.getElementById("popup-pet-level").textContent = lvl;
  const unlockBox = document.getElementById("levelup-unlock-item");
  
  if (ACCESSORY_UNLOCKS[lvl]) {
    const acc = ACCESSORY_UNLOCKS[lvl];
    unlockBox.style.display = "flex";
    unlockBox.querySelector(".unlock-item-icon").textContent = acc.name.split(" ")[0]; // emoji
    unlockBox.querySelector("strong").textContent = acc.name;
  } else {
    unlockBox.style.display = "none";
  }
  
  // Trigger spin/flip animation on pet element
  const petEl = document.getElementById("pet-mong");
  petEl.style.animation = "none";
  void petEl.offsetWidth;
  petEl.style.animation = "levelUpFlip 1s cubic-bezier(0.175, 0.885, 0.32, 1.5) forwards";
  
  // Inject levelUpFlip style once if not present
  if (!document.getElementById("levelup-style")) {
    const style = document.createElement("style");
    style.id = "levelup-style";
    style.innerHTML = `
      @keyframes levelUpFlip {
        0% { transform: scale(1) rotate(0deg); }
        50% { transform: scale(1.6) rotate(360deg); }
        100% { transform: scale(1) rotate(720deg); }
      }
    `;
    document.head.appendChild(style);
  }

  // Restore floating after flip
  setTimeout(() => {
    petEl.style.animation = "petFloat 3s ease-in-out infinite";
  }, 1050);

  // Show Level Up Overlay
  document.getElementById("levelup-overlay").classList.add("active");
  
  updatePetAppearance();
  setPetSpeech(`와!!! 레벨이 올랐어 몽! 나를 멋지게 키워줘서 정말 고마워! 😍`);
}

function feedPet() {
  if (state.pet.snacks > 0) {
    state.pet.snacks--;
    sound.playEat();
    
    // Hearts particles
    createHeartConfetti();
    
    // Add XP
    addXp(15);
    setPetSpeech("냠냠! 진짜 꿀맛이다 몽! 더 열심히 할 일 끝내고 또 줘! 🍪❤️");
    saveState();
    updateUI();
  } else {
    sound.playError();
    
    // Shake button
    const btn = document.getElementById("btn-feed");
    btn.classList.add("shake-item");
    setTimeout(() => btn.classList.remove("shake-item"), 600);
    
    setPetSpeech("앗! 줄 간식이 없어... 오늘의 할 일을 완료해서 🍪간식을 얻어다 줘! 몽!");
  }
}

function addXp(amount) {
  state.pet.xp += amount;
  if (state.pet.xp >= state.pet.nextXp) {
    state.pet.xp -= state.pet.nextXp;
    state.pet.level++;
    state.pet.nextXp = Math.floor(state.pet.nextXp * 1.4);
    setTimeout(() => {
      triggerPetLevelUp();
    }, 400);
  }
}

function createHeartConfetti() {
  const petEl = document.getElementById("pet-mong");
  const petRect = petEl.getBoundingClientRect();
  const container = document.getElementById("app-container");
  const containerRect = container.getBoundingClientRect();
  
  const originX = petRect.left - containerRect.left + petRect.width / 2;
  const originY = petRect.top - containerRect.top + petRect.height / 2;
  
  const hearts = ["❤️", "💖", "💝", "💕", "💛", "💙"];
  
  for (let i = 0; i < 8; i++) {
    const el = document.createElement("span");
    el.className = "heart-particle";
    el.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    el.style.left = `${originX}px`;
    el.style.top = `${originY}px`;
    
    const angle = Math.random() * Math.PI * 2;
    const distance = 40 + Math.random() * 50;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance - 40; // upward bias
    const rot = -30 + Math.random() * 60;
    
    el.style.setProperty('--dx', `${dx}px`);
    el.style.setProperty('--dy', `${dy}px`);
    el.style.setProperty('--rot', `${rot}deg`);
    
    container.appendChild(el);
    setTimeout(() => el.remove(), 1200);
  }
}

// === 5. TODO LOGIC (CRUD) ===
function addTodo() {
  const input = document.getElementById("todo-input");
  const typeSelect = document.getElementById("todo-type-select");
  const text = input.value.trim();
  const type = typeSelect.value;
  
  if (!text) {
    sound.playError();
    input.classList.add("shake-item");
    setTimeout(() => input.classList.remove("shake-item"), 600);
    return;
  }
  
  sound.playPop();
  
  const newTodo = {
    id: Date.now(),
    text: text,
    type: type,
    completed: false,
    createdDate: getTodayString()
  };
  
  state.todos.push(newTodo);
  input.value = "";
  
  // Set tab to match the added todo type
  state.activeTab = type;
  document.querySelectorAll(".tab-btn").forEach(btn => {
    if (btn.dataset.type === type) btn.classList.add("active");
    else btn.classList.remove("active");
  });
  
  setPetSpeech(`할 일 '${text}'이(가) 추가됐어! 하나씩 무찌르자! 🐾`);
  saveState();
  updateUI();
}

function toggleTodo(id) {
  const todo = state.todos.find(t => t.id === id);
  if (!todo) return;
  
  todo.completed = !todo.completed;
  
  if (todo.completed) {
    sound.playSuccess();
    state.pet.snacks++;
    
    // Earn immediate 5 XP just for checking it off
    addXp(5);
    
    setPetSpeech(`대단해! 할 일 완료! 간식 1개와 경험치 5를 얻었다 몽! 🍪⚡`);
  } else {
    sound.playDelete();
    // Reduce snack if unchecked (optional, let's decrement only if they have > 0, to avoid exploit)
    if (state.pet.snacks > 0) {
      state.pet.snacks--;
    }
    setPetSpeech(`아앗, 완료를 취소했어? 간식이 한 개 줄었어 몽. 😢`);
  }
  
  saveState();
  updateUI();
}

function deleteTodo(id) {
  sound.playDelete();
  const todo = state.todos.find(t => t.id === id);
  if (todo) {
    setPetSpeech(`'${todo.text}' 할 일을 지웠어 몽!`);
  }
  state.todos = state.todos.filter(t => t.id !== id);
  saveState();
  updateUI();
}

// === 6. UI RENDER ENGINE ===
function updateUI() {
  // Update Stats labels
  document.getElementById("pet-level").textContent = state.pet.level;
  document.getElementById("current-xp").textContent = state.pet.xp;
  document.getElementById("next-xp").textContent = state.pet.nextXp;
  document.getElementById("snack-count").textContent = state.pet.snacks;
  document.getElementById("streak-count").textContent = state.streak;
  
  // Calculate Progress bar width
  const xpPercent = Math.min(100, (state.pet.xp / state.pet.nextXp) * 100);
  document.getElementById("xp-bar-inner").style.width = `${xpPercent}%`;
  
  // Render Todo items
  const listEl = document.getElementById("todo-list");
  listEl.innerHTML = "";
  
  const filtered = state.todos.filter(t => t.type === state.activeTab);
  
  if (filtered.length === 0) {
    document.getElementById("empty-state").style.display = "flex";
  } else {
    document.getElementById("empty-state").style.display = "none";
    
    // Sort: uncompleted first, then completed
    filtered.sort((a, b) => a.completed - b.completed);
    
    filtered.forEach(todo => {
      const li = document.createElement("li");
      li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
      
      // Checkbox
      const label = document.createElement("label");
      label.className = "todo-checkbox-wrapper";
      
      const input = document.createElement("input");
      input.type = "checkbox";
      input.checked = todo.completed;
      input.addEventListener("change", () => toggleTodo(todo.id));
      
      const checkmark = document.createElement("span");
      checkmark.className = "checkmark";
      
      label.appendChild(input);
      label.appendChild(checkmark);
      
      // Text
      const textSpan = document.createElement("span");
      textSpan.className = "todo-text";
      textSpan.textContent = todo.text;
      
      // Delete
      const delBtn = document.createElement("button");
      delBtn.className = "btn-delete";
      delBtn.innerHTML = "🗑️";
      delBtn.addEventListener("click", () => deleteTodo(todo.id));
      
      li.appendChild(label);
      li.appendChild(textSpan);
      li.appendChild(delBtn);
      
      listEl.appendChild(li);
    });
  }
  
  updatePetAppearance();
}

function resetAllData() {
  if (confirm("정말로 캐릭터 상태와 모든 투두 데이터를 완전히 지우시겠습니까? 몽?")) {
    localStorage.removeItem("pet_todo_state");
    localStorage.removeItem("pet_todo_todos");
    
    // Reset state
    state.todos = [];
    state.pet = { level: 1, xp: 0, nextXp: 100, snacks: 0 };
    state.streak = 0;
    state.lastActiveDate = getTodayString();
    
    sound.playError();
    setPetSpeech("모든 기억이 깨끗하게 지워졌어 몽! 새롭게 다시 키워줘! 🧼");
    saveState();
    updateUI();
  }
}

// === 7. EVENT INITIALIZATION ===
document.addEventListener("DOMContentLoaded", () => {
  loadState();
  checkDailyReset();
  updateUI();
  
  // Tab click handler
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      sound.playBip();
      state.activeTab = btn.dataset.type;
      
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      updateUI();
    });
  });
  
  // Add Todo Events
  document.getElementById("btn-add-todo").addEventListener("click", addTodo);
  document.getElementById("todo-input").addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTodo();
  });
  
  // Feed Button Click
  document.getElementById("btn-feed").addEventListener("click", feedPet);
  
  // Mascot interactive click
  document.getElementById("pet-mong").addEventListener("click", () => {
    sound.playPop();
    // Bouncy animation
    const petEl = document.getElementById("pet-mong");
    petEl.classList.remove("shake-item");
    void petEl.offsetWidth;
    petEl.style.animation = "petWobble 0.5s ease";
    
    if (!document.getElementById("wobble-style")) {
      const style = document.createElement("style");
      style.id = "wobble-style";
      style.innerHTML = `
        @keyframes petWobble {
          0%, 100% { transform: scale(1); }
          25% { transform: scale(1.1, 0.9) rotate(5deg); }
          50% { transform: scale(0.9, 1.1) rotate(-5deg); }
          75% { transform: scale(1.05, 0.95) rotate(2deg); }
        }
      `;
      document.head.appendChild(style);
    }
    
    // Choose random quote
    const randQuote = MONGI_QUOTES[Math.floor(Math.random() * MONGI_QUOTES.length)];
    setPetSpeech(randQuote);
    
    setTimeout(() => {
      petEl.style.animation = "petFloat 3s ease-in-out infinite";
    }, 550);
  });
  
  // Level Up modal close
  document.getElementById("btn-levelup-close").addEventListener("click", () => {
    sound.playBip();
    document.getElementById("levelup-overlay").classList.remove("active");
  });
  
  // Reset Button
  document.getElementById("btn-reset-all").addEventListener("click", resetAllData);
  
  // Unlock audio context on first click
  document.body.addEventListener("click", () => {
    sound.init();
  }, { once: true });
});
