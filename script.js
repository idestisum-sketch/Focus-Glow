// ---------- DATE ----------
const today = new Date().toDateString();
document.getElementById("dateDisplay").textContent = today;


// ---------- STORAGE ----------
let habits = JSON.parse(localStorage.getItem("habits")) || [];
let streak = parseInt(localStorage.getItem("streak")) || 0;
let lastDate = localStorage.getItem("lastDate") || "";
let lastCompleted = localStorage.getItem("lastCompleted") || "";


// ---------- DAILY RESET ----------
if (lastDate !== today) {
  habits.forEach(h => h.done = false);
  localStorage.setItem("lastDate", today);
}


// ---------- RENDER ----------
const list = document.getElementById("habitList");

function render() {
  list.innerHTML = "";

  habits.forEach((habit, i) => {
    const li = document.createElement("li");

    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = habit.done;

    box.onchange = () => {
      habits[i].done = box.checked;
      save();
      checkStreak();
    };

    li.appendChild(box);
    li.append(" " + habit.name);
    list.appendChild(li);
  });

  document.getElementById("streak").textContent = "🔥 Streak: " + streak;
}


// ---------- ADD ----------
function addHabit() {
  const input = document.getElementById("newHabit");
  if (input.value.trim() === "") return;

  habits.push({ name: input.value, done: false });
  input.value = "";

  save();
  render();
}


// ---------- SAVE ----------
function save() {
  localStorage.setItem("habits", JSON.stringify(habits));
  localStorage.setItem("streak", streak);
}


// ---------- STREAK ----------
function checkStreak() {
  const allDone = habits.length > 0 && habits.every(h => h.done);

  if (allDone && lastCompleted !== today) {
    streak++;
    lastCompleted = today;
    localStorage.setItem("lastCompleted", today);
  }

  save();
  render();
}


// ---------- TIMER ----------
let time = 1500;
let interval = null;

function updateTimer() {
  let m = Math.floor(time / 60);
  let s = time % 60;
  document.getElementById("timer").textContent =
    m + ":" + (s < 10 ? "0" : "") + s;
}

function startTimer() {
  if (interval) return;

  interval = setInterval(() => {
    if (time <= 0) {
      clearInterval(interval);
      interval = null;
      alert("Done!");
      return;
    }
    time--;
    updateTimer();
  }, 1000);
}

function pauseTimer() {
  clearInterval(interval);
  interval = null;
}

function resetTimer() {
  clearInterval(interval);
  interval = null;
  time = 1500;
  updateTimer();
}


// ---------- MUSIC ----------
const music = document.getElementById("bgMusic");
const progress = document.getElementById("progress");
let isPlaying = false;

function toggleMusic() {
  if (!music) return;

  if (!isPlaying) {
    music.volume = 1;
    music.play().then(() => {
      isPlaying = true;
    }).catch(err => console.log(err));
  } else {
    music.pause();
    isPlaying = false;
  }
}

// progress update
music.addEventListener("timeupdate", () => {
  if (music.duration) {
    progress.value = (music.currentTime / music.duration) * 100;
  }
});

// seek
progress.addEventListener("input", () => {
  if (music.duration) {
    music.currentTime = (progress.value / 100) * music.duration;
  }
});

function setVolume(value) {
  music.volume = value;
}


// ---------- INIT ----------
updateTimer();
render();