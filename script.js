// ---------- helper: storage ที่ไม่พังถ้าเบราว์เซอร์บล็อก ----------
function store(key, value) {
  try {
    if (value === undefined) return localStorage.getItem(key);
    localStorage.setItem(key, value);
  } catch (e) { return null; }
}

// ---------- นาฬิกา ----------
const clockEl = document.getElementById('clock');
function tick() {
  clockEl.textContent = new Date().toLocaleTimeString('th-TH');
}
tick();
setInterval(tick, 1000);

// ---------- โหมดสี ----------
const themeBtn = document.getElementById('themeBtn');
function setTheme(t) {
  document.documentElement.setAttribute('data-theme', t);
  themeBtn.textContent = t === 'dark' ? '☀️' : '🌙';
  store('theme', t);
}
setTheme(store('theme') ||
  (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
themeBtn.addEventListener('click', () => {
  setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
});

// ---------- เมนูมือถือ ----------
const nav = document.getElementById('nav');
const menuBtn = document.getElementById('menuBtn');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
nav.addEventListener('click', e => {
  if (e.target.tagName === 'A') {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', false);
  }
});

// ---------- กรองการ์ด ----------
const filters = document.getElementById('filters');
filters.addEventListener('click', e => {
  const btn = e.target.closest('.chip');
  if (!btn) return;
  filters.querySelectorAll('.chip').forEach(c => c.classList.toggle('active', c === btn));
  const f = btn.dataset.f;
  document.querySelectorAll('#cards .card').forEach(card => {
    card.classList.toggle('hide', f !== 'all' && card.dataset.cat !== f);
  });
});

// ---------- เช็กลิสต์ขั้นตอน ----------
const boxes = [...document.querySelectorAll('#steps input')];
const bar = document.getElementById('bar');
const progressText = document.getElementById('progressText');
function updateProgress() {
  const done = boxes.filter(b => b.checked).length;
  boxes.forEach(b => b.closest('li').classList.toggle('done', b.checked));
  bar.style.width = (done / boxes.length * 100) + '%';
  progressText.textContent = `ทำแล้ว ${done} จาก ${boxes.length} ขั้นตอน`;
  store('steps', JSON.stringify(boxes.map(b => b.checked)));
}
try {
  const saved = JSON.parse(store('steps') || '[]');
  boxes.forEach((b, i) => { b.checked = !!saved[i]; });
} catch (e) {}
boxes.forEach(b => b.addEventListener('change', updateProgress));
document.getElementById('resetBtn').addEventListener('click', () => {
  boxes.forEach(b => { b.checked = false; });
  updateProgress();
});
updateProgress();

// ---------- แบบทดสอบ ----------
document.getElementById('quizForm').addEventListener('submit', e => {
  e.preventDefault();
  const picked = document.querySelector('input[name="q"]:checked');
  const out = document.getElementById('result');
  if (!picked) { out.className = 'bad'; out.textContent = 'กรุณาเลือกคำตอบก่อน'; return; }
  if (picked.value === '3.3') {
    out.className = 'ok'; out.textContent = 'ถูกต้อง! ขา GPIO ใช้ 3.3 V';
  } else {
    out.className = 'bad'; out.textContent = 'ยังไม่ถูก ลองใหม่อีกครั้ง (ใบ้: ไม่ใช่ 5 V)';
  }
});
