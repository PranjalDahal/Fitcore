// ── App State ────────────────────────────────────────────────────────────────
const state = {
  cals: { goal: 2200, eaten: 1640, p: 138, c: 172, f: 48, pg: 175, cg: 220, fg: 65 },

  meals: [
    { name: 'Oats + Milk',              cal: 310, p: 14, c: 52, f: 6  },
    { name: 'Rice + Dal + Chicken',     cal: 680, p: 58, c: 78, f: 14 },
    { name: 'Boiled Eggs (3)',           cal: 210, p: 18, c: 2,  f: 14 },
    { name: 'Banana + Peanut Butter',   cal: 280, p: 8,  c: 34, f: 12 },
    { name: 'Curd 150g',                cal: 160, p: 10, c: 6,  f: 6  },
  ],

  weights: [
    { date: '2025-06-14', kg: 69.2, note: 'Start'       },
    { date: '2025-06-16', kg: 68.9, note: ''             },
    { date: '2025-06-18', kg: 68.7, note: 'Felt leaner'  },
    { date: '2025-06-20', kg: 68.5, note: ''             },
    { date: '2025-06-22', kg: 68.4, note: 'Good sleep'   },
    { date: '2025-06-24', kg: 68.1, note: ''             },
    { date: '2025-06-25', kg: 68.4, note: 'Today'        },
  ],

  workout: {
    currentDay: 0,
    plan: [
      { day: 'Mon', type: 'Push', exercises: [
        { name: 'Bench Press',           sets: '4×8',  reps: '75 kg',       done: false },
        { name: 'Incline DB Press',      sets: '3×10', reps: '22 kg',       done: false },
        { name: 'Overhead Press',        sets: '3×8',  reps: '50 kg',       done: false },
        { name: 'Lateral Raises',        sets: '3×15', reps: '10 kg',       done: false },
        { name: 'Tricep Pushdown',       sets: '3×12', reps: 'Cable',       done: false },
        { name: 'Overhead Tricep Ext.',  sets: '3×12', reps: '25 kg',       done: false },
      ]},
      { day: 'Tue', type: 'Pull', exercises: [
        { name: 'Deadlift',       sets: '4×5',  reps: '100 kg', done: false },
        { name: 'Barbell Row',    sets: '4×8',  reps: '70 kg',  done: false },
        { name: 'Pull-ups',       sets: '3×8',  reps: 'BW',     done: false },
        { name: 'Face Pulls',     sets: '3×15', reps: 'Cable',  done: false },
        { name: 'Hammer Curls',   sets: '3×12', reps: '14 kg',  done: false },
        { name: 'Barbell Curls',  sets: '3×10', reps: '30 kg',  done: false },
      ]},
      { day: 'Wed', type: 'Legs', exercises: [
        { name: 'Squat',               sets: '4×8',  reps: '90 kg',        done: false },
        { name: 'Leg Press',           sets: '3×12', reps: '120 kg',       done: false },
        { name: 'Romanian Deadlift',   sets: '3×10', reps: '70 kg',        done: false },
        { name: 'Leg Curl',            sets: '3×12', reps: 'Machine',      done: false },
        { name: 'Calf Raises',         sets: '4×15', reps: 'BW+weight',    done: false },
      ]},
      { day: 'Thu', type: 'Push', exercises: [
        { name: 'Overhead Press',  sets: '4×6',  reps: '55 kg', done: false },
        { name: 'Dumbbell Bench',  sets: '3×10', reps: '26 kg', done: false },
        { name: 'Cable Flyes',     sets: '3×12', reps: 'Cable', done: false },
        { name: 'Front Raises',    sets: '3×12', reps: '10 kg', done: false },
        { name: 'Dips',            sets: '3×10', reps: 'BW',    done: false },
      ]},
      { day: 'Fri', type: 'Pull', exercises: [
        { name: 'Weighted Pull-ups',    sets: '4×6',  reps: '+10 kg', done: false },
        { name: 'Seated Cable Row',     sets: '4×10', reps: 'Cable',  done: false },
        { name: 'DB Rows',              sets: '3×10', reps: '30 kg',  done: false },
        { name: 'Reverse Flyes',        sets: '3×15', reps: '8 kg',   done: false },
        { name: 'Incline Curls',        sets: '3×12', reps: '12 kg',  done: false },
      ]},
      { day: 'Sat', type: 'Legs', exercises: [
        { name: 'Front Squat',       sets: '4×8',  reps: '70 kg',    done: false },
        { name: 'Walking Lunges',    sets: '3×12', reps: '20 kg',    done: false },
        { name: 'Leg Extension',     sets: '3×15', reps: 'Machine',  done: false },
        { name: 'Seated Calf Raises',sets: '4×15', reps: 'Machine',  done: false },
      ]},
      { day: 'Sun', type: 'Rest', exercises: [] },
    ]
  },

  timer: { running: false, elapsed: 0, interval: null },
};

// ── Helpers ───────────────────────────────────────────────────────────────────
function fmt(n) {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function tagClass(t) {
  return { Push: 'tag-push', Pull: 'tag-pull', Legs: 'tag-legs', Rest: 'tag-rest' }[t] || 'tag-rest';
}

// ── Date ─────────────────────────────────────────────────────────────────────
function setDate() {
  document.getElementById('dateTag').textContent =
    new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

// ── Tab switching ─────────────────────────────────────────────────────────────
function switchTab(id) {
  const tabIds = ['dashboard', 'workout', 'nutrition', 'progress'];
  document.querySelectorAll('.tab').forEach((t, i) => {
    t.classList.toggle('active', tabIds[i] === id);
  });
  document.querySelectorAll('.pane').forEach(p => p.classList.remove('active'));
  document.getElementById('pane-' + id).classList.add('active');
  if (id === 'progress') setTimeout(renderChart, 50);
}

// ── Dashboard ─────────────────────────────────────────────────────────────────
function updateDashboard() {
  const s = state.cals;
  const pct = Math.min(100, Math.round(s.eaten / s.goal * 100));

  document.getElementById('dash-cal').textContent       = fmt(s.eaten);
  document.getElementById('dash-goal-disp').textContent = fmt(s.goal);
  document.getElementById('dash-cal-bar').style.width   = pct + '%';

  document.getElementById('dash-p').textContent = s.p;
  document.getElementById('dash-c').textContent = s.c;
  document.getElementById('dash-f').textContent = s.f;

  document.getElementById('p-bar').style.width = Math.min(100, Math.round(s.p / s.pg * 100)) + '%';
  document.getElementById('c-bar').style.width = Math.min(100, Math.round(s.c / s.cg * 100)) + '%';
  document.getElementById('f-bar').style.width = Math.min(100, Math.round(s.f / s.fg * 100)) + '%';

  document.getElementById('p-lbl').textContent = s.p + ' / ' + s.pg + 'g';
  document.getElementById('c-lbl').textContent = s.c + ' / ' + s.cg + 'g';
  document.getElementById('f-lbl').textContent = s.f + ' / ' + s.fg + 'g';

  if (state.weights.length > 1) {
    const last  = state.weights[state.weights.length - 1].kg;
    const first = state.weights[state.weights.length - Math.min(7, state.weights.length)].kg;
    const diff  = (last - first).toFixed(1);
    document.getElementById('dash-weight').textContent = last.toFixed(1);
    document.getElementById('dash-trend').textContent =
      (parseFloat(diff) < 0 ? '↓ ' + Math.abs(diff) : '+' + diff) + ' kg this week';
    document.getElementById('dash-trend').style.color =
      parseFloat(diff) < 0 ? 'var(--accent)' : 'var(--warn)';
  }

  const plan = state.workout.plan[state.workout.currentDay];
  const tc   = tagClass(plan.type);
  document.getElementById('dash-day-type').innerHTML =
    plan.type + ' <span class="tag ' + tc + '">Day</span>';
}

// ── Weekly Split (Dashboard) ──────────────────────────────────────────────────
function renderWeeklySplit() {
  document.getElementById('weekly-split').innerHTML =
    state.workout.plan.map((d, i) => `
      <div style="display:flex;align-items:center;justify-content:space-between;padding:7px 0;
           border-bottom:${i === 6 ? 'none' : '1px solid var(--border)'}">
        <div style="font-size:13px;font-weight:${i === state.workout.currentDay ? '700' : '400'};
             color:${i === state.workout.currentDay ? 'var(--text)' : 'var(--label)'}">${d.day}</div>
        <span class="tag ${tagClass(d.type)}">${d.type}</span>
      </div>`).join('');
}

// ── Workout ───────────────────────────────────────────────────────────────────
function renderWorkout() {
  const plan = state.workout.plan[state.workout.currentDay];
  document.getElementById('workout-title').textContent = plan.day + ' · ' + plan.type + ' Day';

  const el = document.getElementById('exercise-list');
  if (!plan.exercises.length) {
    el.innerHTML = '<div style="color:var(--muted);padding:20px 0;text-align:center">Rest day! Recovery is gains. 💤</div>';
  } else {
    el.innerHTML = plan.exercises.map((ex, i) => `
      <div class="workout-item">
        <div class="ex-num">${i + 1}</div>
        <div class="ex-info">
          <div class="ex-name" style="${ex.done ? 'text-decoration:line-through;color:var(--muted)' : ''}">${ex.name}</div>
          <div class="ex-sub">${ex.sets} · ${ex.reps}</div>
        </div>
        <div class="ex-check ${ex.done ? 'done' : ''}" onclick="toggleEx(${i})">${ex.done ? '✓' : ''}</div>
      </div>`).join('');
  }

  document.getElementById('week-plan-list').innerHTML =
    state.workout.plan.map((d, i) => `
      <div style="display:flex;align-items:center;justify-content:space-between;padding:9px 0;
           border-bottom:${i === 6 ? 'none' : '1px solid var(--border)'}">
        <div style="font-size:13px;font-weight:${i === state.workout.currentDay ? '700' : '400'}">
          ${d.day} <span class="tag ${tagClass(d.type)}">${d.type}</span>
        </div>
        ${i === state.workout.currentDay ? '<div style="font-size:11px;color:var(--accent)">← Today</div>' : ''}
      </div>`).join('');
}

function toggleEx(i) {
  state.workout.plan[state.workout.currentDay].exercises[i].done ^= true;
  renderWorkout();
}

function completeWorkout() {
  const exs  = state.workout.plan[state.workout.currentDay].exercises;
  const done = exs.filter(e => e.done).length;
  if (!exs.length) { alert('Rest day logged! ✅'); return; }
  alert(`Workout complete! ${done}/${exs.length} exercises done 💪\nGreat work!`);
}

function changeDay() {
  state.workout.currentDay = (state.workout.currentDay + 1) % state.workout.plan.length;
  renderWorkout();
  updateDashboard();
  renderWeeklySplit();
}

// ── Timer ─────────────────────────────────────────────────────────────────────
function toggleTimer() {
  const t = state.timer;
  if (!t.running) {
    t.running  = true;
    t.interval = setInterval(() => {
      t.elapsed++;
      const m = String(Math.floor(t.elapsed / 60)).padStart(2, '0');
      const s = String(t.elapsed % 60).padStart(2, '0');
      document.getElementById('timer-display').textContent = '⏸ ' + m + ':' + s;
    }, 1000);
  } else {
    t.running = false;
    clearInterval(t.interval);
    const m = String(Math.floor(t.elapsed / 60)).padStart(2, '0');
    const s = String(t.elapsed % 60).padStart(2, '0');
    document.getElementById('timer-display').textContent = '▶ ' + m + ':' + s;
  }
}

// ── Nutrition ─────────────────────────────────────────────────────────────────
function updateNutritionUI() {
  const s      = state.cals;
  const remain = Math.max(0, s.goal - s.eaten);
  const pct    = Math.min(1, s.eaten / s.goal);
  const circ   = 2 * Math.PI * 38;

  document.getElementById('cal-remain').textContent = fmt(remain);
  document.getElementById('cal-eaten').textContent  = fmt(s.eaten);
  document.getElementById('cal-goal').textContent   = fmt(s.goal);
  document.getElementById('dial-arc').setAttribute('stroke-dashoffset', circ * (1 - pct));
  document.getElementById('dial-pct').textContent   = Math.round(pct * 100) + '%';
}

function renderMeals() {
  const el = document.getElementById('meal-log');
  if (!state.meals.length) {
    el.innerHTML = '<div style="color:var(--muted);font-size:13px;padding:12px 0">No meals logged yet.</div>';
    return;
  }
  el.innerHTML = state.meals.map((m, i) => `
    <div class="log-row">
      <div style="flex:1;font-size:13px;font-weight:600">${m.name}</div>
      <div style="font-family:'JetBrains Mono',monospace;font-size:12px;color:var(--accent);margin-right:12px">${m.cal} kcal</div>
      <div style="font-size:11px;color:var(--muted);margin-right:10px">P:${m.p} C:${m.c} F:${m.f}</div>
      <div style="cursor:pointer;color:var(--muted);font-size:16px;line-height:1" onclick="deleteMeal(${i})">×</div>
    </div>`).join('');
}

function logMeal() {
  const name = document.getElementById('food-name').value.trim();
  const cal  = parseFloat(document.getElementById('food-cal').value) || 0;
  const p    = parseFloat(document.getElementById('food-p').value)   || 0;
  const c    = parseFloat(document.getElementById('food-c').value)   || 0;
  const f    = parseFloat(document.getElementById('food-f').value)   || 0;

  if (!name || !cal) { alert('Enter food name and calories.'); return; }

  state.meals.push({ name, cal, p, c, f });
  state.cals.eaten += cal;
  state.cals.p     += p;
  state.cals.c     += c;
  state.cals.f     += f;

  ['food-name', 'food-cal', 'food-p', 'food-c', 'food-f'].forEach(id => {
    document.getElementById(id).value = '';
  });
  renderMeals();
  updateNutritionUI();
  updateDashboard();
}

function deleteMeal(i) {
  const m = state.meals[i];
  state.cals.eaten -= m.cal;
  state.cals.p     -= m.p;
  state.cals.c     -= m.c;
  state.cals.f     -= m.f;
  state.meals.splice(i, 1);
  renderMeals();
  updateNutritionUI();
  updateDashboard();
}

// ── Progress / Weight ─────────────────────────────────────────────────────────
function renderWeightLog() {
  const el   = document.getElementById('weight-log');
  const rows = [...state.weights].reverse();
  el.innerHTML = rows.map((w, i) => {
    const prev  = rows[i + 1];
    const delta = prev ? (w.kg - prev.kg).toFixed(1) : null;
    const tc    = delta === null ? '' : (parseFloat(delta) < 0 ? 'down' : 'up');
    const tt    = delta === null ? '—' : (parseFloat(delta) > 0 ? '+' + delta : delta);
    return `<div class="log-row">
      <div class="log-date">${w.date.slice(5)}</div>
      <div class="log-weight">${w.kg} kg</div>
      <div class="log-note">${w.note}</div>
      <div class="trend ${tc}">${tt}</div>
    </div>`;
  }).join('');
}

function logWeight() {
  const kg   = parseFloat(document.getElementById('weight-inp').value);
  const note = document.getElementById('note-inp').value.trim();
  if (!kg) { alert('Enter a valid weight.'); return; }

  state.weights.push({ date: new Date().toISOString().slice(0, 10), kg, note });
  document.getElementById('weight-inp').value = '';
  document.getElementById('note-inp').value   = '';
  renderWeightLog();
  renderChart();
  updateDashboard();
}

// ── Chart ─────────────────────────────────────────────────────────────────────
function renderChart() {
  const canvas = document.getElementById('progress-chart');
  if (!canvas) return;

  const ctx  = canvas.getContext('2d');
  const dpr  = window.devicePixelRatio || 1;
  const w    = canvas.offsetWidth || 600;
  const h    = 140;

  canvas.width  = w * dpr;
  canvas.height = h * dpr;
  ctx.scale(dpr, dpr);

  const data = state.weights.slice(-10);
  const vals = data.map(d => d.kg);

  if (vals.length < 2) {
    ctx.fillStyle = '#6b7280';
    ctx.font      = '13px Space Grotesk';
    ctx.fillText('Log more entries to see chart.', 20, 70);
    return;
  }

  const mn = Math.min(...vals) - 0.5;
  const mx = Math.max(...vals) + 0.5;
  const pL = 44, pR = 12, pT = 12, pB = 28;
  const cw = w - pL - pR;
  const ch = h - pT - pB;

  ctx.clearRect(0, 0, w, h);

  // Grid lines
  ctx.strokeStyle = '#2a3040';
  ctx.lineWidth   = 1;
  for (let i = 0; i <= 4; i++) {
    const y = pT + (ch / 4) * i;
    ctx.beginPath(); ctx.moveTo(pL, y); ctx.lineTo(pL + cw, y); ctx.stroke();
    ctx.fillStyle   = '#6b7280';
    ctx.font        = '10px JetBrains Mono';
    ctx.textAlign   = 'right';
    ctx.fillText((mx - (mx - mn) * i / 4).toFixed(1), pL - 4, y + 4);
  }

  const xAt = i => pL + (cw / (vals.length - 1)) * i;
  const yAt = v => pT + ch - ((v - mn) / (mx - mn)) * ch;

  // Fill gradient
  const grad = ctx.createLinearGradient(0, pT, 0, pT + ch);
  grad.addColorStop(0, 'rgba(0,229,160,0.2)');
  grad.addColorStop(1, 'rgba(0,229,160,0)');

  ctx.beginPath();
  ctx.moveTo(xAt(0), yAt(vals[0]));
  vals.forEach((v, i) => { if (i > 0) ctx.lineTo(xAt(i), yAt(v)); });
  ctx.lineTo(xAt(vals.length - 1), pT + ch);
  ctx.lineTo(xAt(0), pT + ch);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  // Line
  ctx.beginPath();
  ctx.strokeStyle = '#00e5a0';
  ctx.lineWidth   = 2.5;
  ctx.lineJoin    = 'round';
  ctx.moveTo(xAt(0), yAt(vals[0]));
  vals.forEach((v, i) => { if (i > 0) ctx.lineTo(xAt(i), yAt(v)); });
  ctx.stroke();

  // Dots
  vals.forEach((v, i) => {
    ctx.beginPath(); ctx.arc(xAt(i), yAt(v), 4, 0, Math.PI * 2);
    ctx.fillStyle = '#00e5a0'; ctx.fill();
    ctx.beginPath(); ctx.arc(xAt(i), yAt(v), 2, 0, Math.PI * 2);
    ctx.fillStyle = '#0d0f14'; ctx.fill();
  });

  // Date labels
  ctx.fillStyle  = '#6b7280';
  ctx.font       = '10px Space Grotesk';
  ctx.textAlign  = 'center';
  data.forEach((d, i) => ctx.fillText(d.date.slice(5), xAt(i), h - 4));
}

// ── Init ──────────────────────────────────────────────────────────────────────
setDate();
updateDashboard();
renderWeeklySplit();
renderWorkout();
renderMeals();
renderWeightLog();
updateNutritionUI();

window.addEventListener('resize', () => {
  if (document.getElementById('pane-progress').classList.contains('active')) renderChart();
});