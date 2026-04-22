const STORAGE_KEY = 'silka3_state_v1';
const APP_VERSION = '1.0.0';
const REST_SECONDS = 60;
const DEFAULT_IMAGE_BASE = 'images';
const MONTHS_PL = ['sty', 'lut', 'mar', 'kwi', 'maj', 'cze', 'lip', 'sie', 'wrz', 'paź', 'lis', 'gru'];
const DAYS_PL = ['niedziela', 'poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota'];

let deferredInstallPrompt = null;
let uiInterval = null;
let celebrationTimeout = null;

const seedExercises = [
  { id: 1, name: 'Ćwiczenie 1', reps: '5-10 min', plannedSets: 1, weight: '', active: true, restEnabled: false, helperImages: [], image: `${DEFAULT_IMAGE_BASE}/1.jpg` },
  { id: 2, name: 'Ćwiczenie 2', reps: '12-15 powtórzeń', plannedSets: 1, weight: '', active: true, restEnabled: false, helperImages: [], image: `${DEFAULT_IMAGE_BASE}/2.jpg` },
  { id: 3, name: 'Ćwiczenie 3', reps: '12-15 powtórzeń', plannedSets: 1, weight: '', active: true, restEnabled: false, helperImages: [], image: `${DEFAULT_IMAGE_BASE}/3.jpg` },
  { id: 4, name: 'Ćwiczenie 4', reps: '12-15 powtórzeń', plannedSets: 1, weight: '', active: true, restEnabled: false, helperImages: [], image: `${DEFAULT_IMAGE_BASE}/4.jpg` },
  { id: 5, name: 'Ćwiczenie 5', reps: '12-15 powtórzeń', plannedSets: 1, weight: '', active: true, restEnabled: false, helperImages: [], image: `${DEFAULT_IMAGE_BASE}/5.jpg` },
  { id: 6, name: 'Ćwiczenie 6', reps: '12-15 powtórzeń', plannedSets: 2, weight: '', active: true, restEnabled: false, helperImages: [], image: `${DEFAULT_IMAGE_BASE}/6.jpg` },
  { id: 7, name: 'Ćwiczenie 7', reps: '10-12 powtórzeń', plannedSets: 2, weight: '', active: true, restEnabled: false, helperImages: [], image: `${DEFAULT_IMAGE_BASE}/7.jpg` },
  { id: 8, name: 'Ćwiczenie 8', reps: '12 powtórzeń', plannedSets: 4, weight: '10 kg', active: true, restEnabled: true, helperImages: [], image: `${DEFAULT_IMAGE_BASE}/8.jpg` },
  { id: 9, name: 'Ćwiczenie 9', reps: '12 powtórzeń', plannedSets: 4, weight: '', active: true, restEnabled: true, helperImages: [], image: `${DEFAULT_IMAGE_BASE}/9.jpg` },
  { id: 10, name: 'Ćwiczenie 10', reps: '12 powtórzeń', plannedSets: 4, weight: '14 kg', active: true, restEnabled: true, helperImages: [], image: `${DEFAULT_IMAGE_BASE}/10.jpg` },
  { id: 11, name: 'Ćwiczenie 11', reps: '12 powtórzeń', plannedSets: 4, weight: '30 kg', active: true, restEnabled: true, helperImages: [], image: `${DEFAULT_IMAGE_BASE}/11.jpg` },
  { id: 12, name: 'Ćwiczenie 12', reps: '12 powtórzeń', plannedSets: 3, weight: '32 kg', active: true, restEnabled: true, helperImages: [], image: `${DEFAULT_IMAGE_BASE}/12.jpg` },
  { id: 13, name: 'Ćwiczenie 13', reps: '12 powtórzeń', plannedSets: 3, weight: '13,5 kg', active: true, restEnabled: true, helperImages: [], image: `${DEFAULT_IMAGE_BASE}/13.jpg` },
  { id: 14, name: 'Ćwiczenie 14', reps: '12 powtórzeń', plannedSets: 3, weight: '9 kg', active: true, restEnabled: true, helperImages: [], image: `${DEFAULT_IMAGE_BASE}/14.jpg` },
  { id: 15, name: 'Ćwiczenie 15', reps: '8-10 powtórzeń', plannedSets: 2, weight: '', active: true, restEnabled: true, helperImages: [], image: `${DEFAULT_IMAGE_BASE}/15.jpg` },
];

const seedHistory = [
  { date: '2026-04-19', duration: '01:45' },
  { date: '2026-04-16', duration: '01:42' },
  { date: '2026-04-11', duration: '01:50' },
  { date: '2026-03-10', duration: '01:44' },
  { date: '2026-03-01', duration: '01:53' },
  { date: '2026-02-26', duration: '01:58' },
  { date: '2026-02-20', duration: '02:05' },
  { date: '2026-02-18', duration: '01:49' },
  { date: '2026-02-14', duration: '01:24' },
  { date: '2026-02-11', duration: '01:56' },
  { date: '2026-02-07', duration: '01:54' },
  { date: '2026-02-04', duration: '01:52' },
  { date: '2025-10-23', duration: '01:56' },
  { date: '2025-10-16', duration: '01:37' },
  { date: '2025-10-02', duration: '01:37' },
  { date: '2025-09-14', duration: '01:36' },
  { date: '2025-08-26', duration: '01:41' },
  { date: '2025-08-22', duration: '01:34' },
  { date: '2025-08-20', duration: '01:00' },
  { date: '2025-08-19', duration: '02:04' },
  { date: '2025-04-16', duration: '01:50' },
  { date: '2025-03-14', duration: '01:52' },
  { date: '2025-02-02', duration: '01:45' },
  { date: '2025-01-30', duration: '01:52' },
  { date: '2025-01-19', duration: '01:47' },
  { date: '2025-01-15', duration: '01:39' },
  { date: '2025-01-06', duration: '01:53' },
  { date: '2024-12-28', duration: '01:51' },
  { date: '2024-12-21', duration: '01:42' },
  { date: '2024-12-16', duration: '01:35' },
  { date: '2024-12-10', duration: '01:44' },
  { date: '2024-11-24', duration: '01:41' },
  { date: '2024-11-19', duration: '01:43' },
];

let state = loadState();

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (saved && saved.version === APP_VERSION) {
      return normalizeState(saved);
    }
  } catch (error) {
    console.warn('Nie udało się wczytać stanu.', error);
  }
  return normalizeState({
    version: APP_VERSION,
    view: 'home',
    historyEditDraft: null,
    exerciseEditorDraft: null,
    detailEditDraft: null,
    exercises: structuredClone(seedExercises),
    history: structuredClone(seedHistory),
    workout: null,
    celebration: null,
  });
}

function normalizeState(input) {
  const next = {
    version: APP_VERSION,
    view: input.view || 'home',
    historyEditDraft: input.historyEditDraft || null,
    exerciseEditorDraft: input.exerciseEditorDraft || null,
    detailEditDraft: input.detailEditDraft || null,
    exercises: Array.isArray(input.exercises) && input.exercises.length ? input.exercises.map(normalizeExercise) : structuredClone(seedExercises),
    history: Array.isArray(input.history) && input.history.length ? input.history.map(normalizeHistoryRow).sort((a, b) => b.date.localeCompare(a.date)) : structuredClone(seedHistory),
    workout: normalizeWorkout(input.workout),
    celebration: input.celebration || null,
  };
  return next;
}

function normalizeExercise(exercise, index = 0) {
  return {
    id: Number(exercise.id ?? index + 1),
    name: String(exercise.name || `Ćwiczenie ${index + 1}`),
    reps: String(exercise.reps || ''),
    plannedSets: clampInt(exercise.plannedSets, 1),
    weight: String(exercise.weight || ''),
    active: exercise.active !== false,
    restEnabled: Boolean(exercise.restEnabled),
    helperImages: Array.isArray(exercise.helperImages) ? exercise.helperImages.filter(Boolean) : [],
    image: String(exercise.image || `${DEFAULT_IMAGE_BASE}/${index + 1}.jpg`),
  };
}

function normalizeHistoryRow(row) {
  return {
    date: String(row.date),
    duration: String(row.duration || '—'),
  };
}

function normalizeWorkout(workout) {
  if (!workout) return null;
  return {
    screen: workout.screen || 'list',
    selectedExerciseId: workout.selectedExerciseId ?? null,
    workoutStartExactMs: workout.workoutStartExactMs || null,
    workoutStartRoundedMs: workout.workoutStartRoundedMs || null,
    restEndsAt: workout.restEndsAt || null,
    date: workout.date || dateOnly(new Date()),
    exercises: Array.isArray(workout.exercises) ? workout.exercises.map((exercise, index) => ({
      ...normalizeExercise(exercise, index),
      completedSets: clampInt(exercise.completedSets, 0),
    })) : structuredClone(seedExercises).map((exercise) => ({ ...exercise, completedSets: 0 })),
  };
}

function clampInt(value, fallback) {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : fallback;
}

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function setState(patchOrUpdater, { persistState = true, rerender = true } = {}) {
  const next = typeof patchOrUpdater === 'function' ? patchOrUpdater(structuredClone(state)) : { ...state, ...patchOrUpdater };
  state = normalizeState(next);
  if (persistState) persist();
  if (rerender) render();
}

function startWorkout() {
  const exercises = state.exercises.map((exercise) => ({ ...structuredClone(exercise), completedSets: 0 }));
  setState({
    view: 'workout-list',
    historyEditDraft: null,
    detailEditDraft: null,
    workout: {
      screen: 'list',
      selectedExerciseId: null,
      workoutStartExactMs: null,
      workoutStartRoundedMs: null,
      restEndsAt: null,
      date: dateOnly(new Date()),
      exercises,
    },
  });
}

function openExercise(exerciseId) {
  setState((draft) => {
    if (!draft.workout) return draft;
    if (!draft.workout.workoutStartExactMs) {
      const now = new Date();
      draft.workout.workoutStartExactMs = now.getTime();
      const rounded = new Date(now);
      rounded.setSeconds(0, 0);
      draft.workout.workoutStartRoundedMs = rounded.getTime();
    }
    draft.workout.selectedExerciseId = exerciseId;
    draft.workout.screen = 'detail';
    draft.view = 'workout-detail';
    return draft;
  });
}

function backToList() {
  setState((draft) => {
    if (draft.workout) {
      draft.workout.screen = 'list';
    }
    draft.view = 'workout-list';
    draft.detailEditDraft = null;
    return draft;
  });
}

function openExerciseEditor() {
  setState({
    view: 'exercise-editor',
    exerciseEditorDraft: structuredClone(state.exercises),
    historyEditDraft: null,
  });
}

function cancelExerciseEditor() {
  setState({ view: 'home', exerciseEditorDraft: null });
}

function saveExerciseEditor() {
  setState((draft) => {
    draft.exercises = (draft.exerciseEditorDraft || []).map(normalizeExercise);
    if (draft.workout && !draft.workout.workoutStartExactMs) {
      draft.workout.exercises = draft.exercises.map((exercise) => ({ ...structuredClone(exercise), completedSets: 0 }));
    }
    draft.exerciseEditorDraft = null;
    draft.view = 'home';
    return draft;
  });
}

function startHistoryEdit() {
  setState({ historyEditDraft: structuredClone(state.history), view: 'home' });
}

function cancelHistoryEdit() {
  setState({ historyEditDraft: null });
}

function saveHistoryEdit() {
  setState((draft) => {
    draft.history = (draft.historyEditDraft || []).map(normalizeHistoryRow).sort((a, b) => b.date.localeCompare(a.date));
    draft.historyEditDraft = null;
    return draft;
  });
}

function updateHistoryDraft(index, value) {
  setState((draft) => {
    if (!draft.historyEditDraft?.[index]) return draft;
    draft.historyEditDraft[index].date = value;
    draft.historyEditDraft.sort((a, b) => b.date.localeCompare(a.date));
    return draft;
  });
}

function updateExerciseDraft(index, field, value) {
  setState((draft) => {
    if (!draft.exerciseEditorDraft?.[index]) return draft;
    const target = draft.exerciseEditorDraft[index];
    if (field === 'plannedSets') {
      target[field] = clampInt(value, target[field]);
    } else if (field === 'active' || field === 'restEnabled') {
      target[field] = Boolean(value);
    } else if (field === 'helperImages') {
      target[field] = String(value).split('\n').map((entry) => entry.trim()).filter(Boolean);
    } else {
      target[field] = value;
    }
    return draft;
  });
}

function openDetailEdit() {
  const exercise = getSelectedExercise();
  if (!exercise) return;
  setState({ detailEditDraft: structuredClone(exercise) });
}

function closeDetailEdit() {
  setState({ detailEditDraft: null });
}

function saveDetailEdit() {
  setState((draft) => {
    if (!draft.detailEditDraft) return draft;
    const normalized = normalizeExercise(draft.detailEditDraft, draft.detailEditDraft.id - 1);
    if (draft.workout) {
      const index = draft.workout.exercises.findIndex((exercise) => exercise.id === normalized.id);
      if (index >= 0) {
        const completedSets = draft.workout.exercises[index].completedSets;
        draft.workout.exercises[index] = { ...normalized, completedSets: Math.min(completedSets, normalized.plannedSets) };
      }
    }
    const templateIndex = draft.exercises.findIndex((exercise) => exercise.id === normalized.id);
    if (templateIndex >= 0) {
      draft.exercises[templateIndex] = normalized;
    }
    draft.detailEditDraft = null;
    return draft;
  });
}

function updateDetailDraft(field, value) {
  setState((draft) => {
    if (!draft.detailEditDraft) return draft;
    if (field === 'plannedSets') {
      draft.detailEditDraft[field] = clampInt(value, draft.detailEditDraft[field]);
    } else if (field === 'active' || field === 'restEnabled') {
      draft.detailEditDraft[field] = Boolean(value);
    } else if (field === 'helperImages') {
      draft.detailEditDraft[field] = String(value).split('\n').map((entry) => entry.trim()).filter(Boolean);
    } else {
      draft.detailEditDraft[field] = value;
    }
    return draft;
  });
}

function getSelectedExercise() {
  if (!state.workout?.selectedExerciseId) return null;
  return state.workout.exercises.find((exercise) => exercise.id === state.workout.selectedExerciseId) || null;
}

function getWorkoutProgress() {
  const workoutExercises = state.workout?.exercises || [];
  const activeExercises = workoutExercises.filter((exercise) => exercise.active);
  const total = activeExercises.reduce((sum, exercise) => sum + exercise.plannedSets, 0);
  const done = activeExercises.reduce((sum, exercise) => sum + Math.min(exercise.completedSets, exercise.plannedSets), 0);
  return { done, left: Math.max(0, total - done), total };
}

function getRemainingRestSeconds() {
  if (!state.workout?.restEndsAt) return 0;
  return Math.max(0, Math.ceil((state.workout.restEndsAt - Date.now()) / 1000));
}

function confirmSeries() {
  setState((draft) => {
    if (!draft.workout?.selectedExerciseId) return draft;
    const selected = draft.workout.exercises.find((exercise) => exercise.id === draft.workout.selectedExerciseId);
    if (!selected || !selected.active) return draft;

    if (draft.workout.restEndsAt && draft.workout.restEndsAt > Date.now()) {
      draft.workout.restEndsAt = null;
      return draft;
    }

    if (selected.completedSets >= selected.plannedSets) return draft;

    selected.completedSets += 1;
    const exerciseFinished = selected.completedSets >= selected.plannedSets;
    const allDone = draft.workout.exercises.filter((exercise) => exercise.active).every((exercise) => exercise.completedSets >= exercise.plannedSets);

    if (allDone) {
      draft.workout.restEndsAt = null;
      draft.celebration = { type: 'workout', label: 'Trening zakończony' };
      return draft;
    }

    if (exerciseFinished) {
      draft.workout.restEndsAt = null;
      draft.celebration = { type: 'exercise', label: selected.name };
      return draft;
    }

    draft.workout.restEndsAt = selected.restEnabled ? Date.now() + REST_SECONDS * 1000 : null;
    return draft;
  });

  handleCelebrationIfNeeded();
}

function handleCelebrationIfNeeded() {
  if (!state.celebration) return;
  clearTimeout(celebrationTimeout);
  celebrationTimeout = window.setTimeout(() => {
    if (state.celebration?.type === 'exercise') {
      setState((draft) => {
        draft.celebration = null;
        if (draft.workout) {
          draft.workout.screen = 'list';
        }
        draft.view = 'workout-list';
        return draft;
      });
      return;
    }

    if (state.celebration?.type === 'workout') {
      finishWorkout();
    }
  }, 3000);
}

function finishWorkout() {
  setState((draft) => {
    if (!draft.workout) return draft;
    const now = new Date();
    const endRounded = new Date(now);
    endRounded.setSeconds(0, 0);
    const duration = calculateDurationFromRounded(draft.workout.workoutStartRoundedMs, endRounded.getTime());
    const today = draft.workout.date || dateOnly(now);

    draft.history = [{ date: today, duration }, ...draft.history.filter((row) => row.date !== today)].sort((a, b) => b.date.localeCompare(a.date));
    draft.celebration = null;
    draft.workout = null;
    draft.view = 'home';
    draft.detailEditDraft = null;
    return draft;
  });
}

function calculateDurationFromRounded(startRoundedMs, endRoundedMs) {
  if (!startRoundedMs || !endRoundedMs) return '00:00';
  const diff = Math.max(0, endRoundedMs - startRoundedMs);
  const totalMinutes = Math.round(diff / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

function goHome() {
  setState({ view: 'home', detailEditDraft: null });
}

function dateOnly(date) {
  const next = new Date(date);
  next.setHours(0, 0, 0, 0);
  return next.toISOString().slice(0, 10);
}

function parseIsoDate(value) {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function formatDateLabel(isoDate) {
  const date = parseIsoDate(isoDate);
  return `${date.getDate()}-${MONTHS_PL[date.getMonth()]}`;
}

function formatDayLabel(isoDate) {
  return DAYS_PL[parseIsoDate(isoDate).getDay()];
}

function diffDays(fromIso, toIso) {
  const start = parseIsoDate(fromIso);
  const end = parseIsoDate(toIso);
  return Math.round((end.getTime() - start.getTime()) / 86400000);
}

function subtractMonths(date, months) {
  return new Date(date.getFullYear(), date.getMonth() - months, date.getDate());
}

function formatAverage(value) {
  if (!Number.isFinite(value)) return '—';
  const rounded = Math.round(value * 10) / 10;
  return String(rounded).replace('.', ',');
}

function buildComputedHistory(baseHistory) {
  const today = dateOnly(new Date());
  const history = baseHistory.map(normalizeHistoryRow).sort((a, b) => b.date.localeCompare(a.date));
  const alreadyToday = history.some((row) => row.date === today);
  const decorated = [...history];
  if (!alreadyToday) {
    decorated.unshift({ date: today, duration: '—', simulated: true });
  }

  const ascendingByYear = new Map();
  const ascending = [...decorated].sort((a, b) => a.date.localeCompare(b.date));
  for (const row of ascending) {
    const year = row.date.slice(0, 4);
    const count = (ascendingByYear.get(year) || 0) + 1;
    ascendingByYear.set(year, count);
    row.trainingNumber = count;
  }

  const result = decorated.map((row, index) => {
    const previous = decorated[index + 1] || null;
    const currentDate = parseIsoDate(row.date);
    const windowStart = subtractMonths(currentDate, 3);
    const threeMonthSessions = decorated.filter((entry) => {
      const date = parseIsoDate(entry.date);
      return date <= currentDate && date >= windowStart;
    });
    const yearStart = new Date(currentDate.getFullYear(), 0, 1);
    const sameYearSessions = decorated.filter((entry) => {
      const date = parseIsoDate(entry.date);
      return date <= currentDate && date >= yearStart;
    });
    const days3M = Math.max(1, diffDays(dateOnly(windowStart), row.date) + 1) / Math.max(1, threeMonthSessions.length);
    const daysBR = Math.max(1, diffDays(dateOnly(yearStart), row.date) + 1) / Math.max(1, sameYearSessions.length);
    return {
      ...row,
      day: formatDayLabel(row.date),
      dateLabel: formatDateLabel(row.date),
      breakDays: previous ? diffDays(previous.date, row.date) : null,
      avg3m: formatAverage(days3M),
      avgBr: formatAverage(daysBR),
      trainingNumber: row.trainingNumber,
      isTodayDone: row.date === today && !row.simulated,
      rowClass: row.simulated ? 'simulated' : row.date === today ? 'today-done' : (index % 2 === 0 ? 'alt-a' : 'alt-b'),
    };
  });
  return result;
}

function formatElapsedWorkout() {
  if (!state.workout?.workoutStartExactMs) return '';
  const diffSeconds = Math.max(0, Math.floor((Date.now() - state.workout.workoutStartExactMs) / 1000));
  const minutes = Math.floor(diffSeconds / 60);
  const seconds = diffSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

function triggerAnimatedAction(button, callback) {
  if (!button || button.classList.contains('disabled')) return;
  button.classList.add('animating');
  window.setTimeout(() => {
    button.classList.remove('animating');
    callback();
  }, 3000);
}

function maybeRegisterServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch((error) => {
      console.warn('Rejestracja Service Workera nie powiodła się.', error);
    });
  }
}

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  render();
});

window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  render();
});

function render() {
  const app = document.getElementById('app');
  if (!app) return;
  app.innerHTML = renderApp();
  bindCommonEvents();
  bindImageFallbacks();
  handleCelebrationIfNeeded();
  ensureUiTicker();
}

function renderApp() {
  const celebration = state.celebration ? renderCelebration() : '';
  return `
    <div class="app-shell">
      ${state.view === 'home' ? renderHomeScreen() : ''}
      ${state.view === 'exercise-editor' ? renderExerciseEditorScreen() : ''}
      ${state.view === 'workout-list' ? renderWorkoutListScreen() : ''}
      ${state.view === 'workout-detail' ? renderWorkoutDetailScreen() : ''}
      ${celebration}
      ${state.detailEditDraft ? renderDetailEditModal() : ''}
    </div>
  `;
}

function renderHomeScreen() {
  const computedHistory = buildComputedHistory(state.historyEditDraft || state.history);
  const editing = Boolean(state.historyEditDraft);
  return `
    <section class="screen home-screen">
      <div class="top-actions">
        <button class="big-action edit ${editing ? 'disabled' : ''}" data-action="open-editor" ${editing ? 'disabled' : ''}>
          <span class="emoji">🛠️</span>
          <span class="caption">Edytuj ćwiczenia</span>
        </button>
        <button class="big-action start ${editing ? 'disabled' : ''}" data-action="start-workout" ${editing ? 'disabled' : ''}>
          <span class="emoji">▶️</span>
          <span class="caption">Start treningu</span>
        </button>
      </div>
      <div class="history-card">
        <div class="history-toolbar">
          <button class="small-icon-btn yellow ${editing ? 'hidden' : ''}" data-action="history-edit-start" aria-label="Edytuj historię">🗓️</button>
          <button class="small-icon-btn red ${editing ? '' : 'hidden'}" data-action="history-edit-cancel" aria-label="Anuluj edycję">✖️</button>
          <p class="toolbar-title">Historia treningów</p>
          <button class="small-icon-btn green ${editing ? '' : 'hidden'}" data-action="history-edit-save" aria-label="Zapisz historię">✔️</button>
          <span class="small-icon-btn ${editing ? 'hidden' : ''}" style="visibility:hidden">•</span>
        </div>
        <div class="table-wrap">
          <table class="history-table">
            <thead>
              <tr>
                <th>#️⃣</th>
                <th>📅</th>
                <th>🗓️</th>
                <th>⏱️</th>
                <th>⏸️</th>
                <th>📈 3M</th>
                <th>📊 BR</th>
              </tr>
            </thead>
            <tbody>
              ${computedHistory.map((row, index) => renderHistoryRow(row, index, editing)).join('')}
            </tbody>
          </table>
        </div>
        ${deferredInstallPrompt ? '<button class="install-btn" data-action="install-pwa">📲 Zainstaluj</button>' : ''}
      </div>
    </section>
  `;
}

function renderHistoryRow(row, index, editing) {
  const editableRows = state.historyEditDraft || [];
  const editableIndex = editableRows.findIndex((entry) => entry.date === row.date && entry.duration === row.duration);
  const dateCell = editing && !row.simulated
    ? `<input type="date" value="${row.date}" data-history-index="${editableIndex}" />`
    : row.dateLabel;
  return `
    <tr class="history-row ${row.rowClass}">
      <td>${row.trainingNumber}</td>
      <td>${dateCell}</td>
      <td>${row.day}</td>
      <td>${row.duration}</td>
      <td>${row.breakDays ?? '—'}</td>
      <td>${row.avg3m}</td>
      <td>${row.avgBr}</td>
    </tr>
  `;
}

function renderExerciseEditorScreen() {
  const draft = state.exerciseEditorDraft || structuredClone(state.exercises);
  return `
    <section class="screen home-editor-screen">
      <div class="screen-header">
        <button class="small-icon-btn red" data-action="editor-cancel">✖️</button>
        <p class="toolbar-title">Edytor ćwiczeń</p>
        <button class="small-icon-btn green" data-action="editor-save">✔️</button>
      </div>
      <div class="notice">Zdjęcia główne wrzuć do folderu <strong>images/</strong> jako <strong>1.jpg ... 15.jpg</strong>. Zdjęcia pomocnicze możesz dopisać jako własne ścieżki, po jednej w linii.</div>
      <div class="editor-list">
        ${draft.map((exercise, index) => renderExerciseEditorCard(exercise, index)).join('')}
      </div>
    </section>
  `;
}

function renderExerciseEditorCard(exercise, index) {
  return `
    <div class="editor-card">
      <h3>${exercise.name}</h3>
      <div class="form-grid">
        <div class="field">
          <label>Nazwa</label>
          <input type="text" value="${escapeHtml(exercise.name)}" data-editor-index="${index}" data-editor-field="name" />
        </div>
        <div class="field">
          <label>Powtórzenia / czas</label>
          <input type="text" value="${escapeHtml(exercise.reps)}" data-editor-index="${index}" data-editor-field="reps" />
        </div>
        <div class="field">
          <label>Liczba serii</label>
          <input type="number" min="1" value="${exercise.plannedSets}" data-editor-index="${index}" data-editor-field="plannedSets" />
        </div>
        <div class="field">
          <label>Waga</label>
          <input type="text" value="${escapeHtml(exercise.weight)}" data-editor-index="${index}" data-editor-field="weight" />
        </div>
        <div class="field">
          <label>Ścieżka zdjęcia głównego</label>
          <input type="text" value="${escapeHtml(exercise.image)}" data-editor-index="${index}" data-editor-field="image" />
        </div>
        <div class="field">
          <label>Zdjęcia pomocnicze</label>
          <textarea data-editor-index="${index}" data-editor-field="helperImages">${escapeHtml((exercise.helperImages || []).join('\n'))}</textarea>
        </div>
        <div class="switch-row">
          <span>Aktywne w planie</span>
          <input type="checkbox" ${exercise.active ? 'checked' : ''} data-editor-index="${index}" data-editor-field="active" />
        </div>
        <div class="switch-row">
          <span>Odliczanie przerwy</span>
          <input type="checkbox" ${exercise.restEnabled ? 'checked' : ''} data-editor-index="${index}" data-editor-field="restEnabled" />
        </div>
      </div>
      <div class="badges">
        <span class="badge">ID ${exercise.id}</span>
        <span class="badge">${exercise.restEnabled ? 'przerwa 60 s' : 'bez przerwy'}</span>
        <span class="badge">${exercise.active ? 'aktywne' : 'wyłączone'}</span>
      </div>
    </div>
  `;
}

function renderWorkoutListScreen() {
  const progress = getWorkoutProgress();
  const restSeconds = getRemainingRestSeconds();
  const selected = getSelectedExercise();
  const buttonMode = restSeconds > 0 ? 'yellow' : selected ? 'green' : 'disabled';
  const buttonLabel = restSeconds > 0 ? `${restSeconds}` : selected ? 'SERIA' : 'WYBIERZ';
  return `
    <section class="screen workout-screen">
      ${renderTopPanel(progress, buttonMode, buttonLabel)}
      <div class="bottom-panel">
        <div class="exercise-list">
          ${(state.workout?.exercises || []).map((exercise) => renderExerciseCard(exercise)).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderWorkoutDetailScreen() {
  const progress = getWorkoutProgress();
  const restSeconds = getRemainingRestSeconds();
  const exercise = getSelectedExercise();
  if (!exercise) {
    return renderWorkoutListScreen();
  }
  const buttonMode = restSeconds > 0 ? 'yellow' : 'green';
  const buttonLabel = restSeconds > 0 ? `${restSeconds}` : 'SERIA';
  return `
    <section class="screen workout-screen">
      ${renderTopPanel(progress, buttonMode, buttonLabel, true)}
      <div class="bottom-panel">
        <div class="detail-toolbar">
          <button class="small-icon-btn yellow" data-action="detail-edit">✏️</button>
          <p class="toolbar-title">Wykonanie ćwiczenia</p>
          <button class="small-icon-btn" data-action="back-to-list">↩️</button>
        </div>
        <div class="detail-layout">
          <div class="detail-main">
            ${renderImageSlot(exercise.image, exercise.name, 'main-image-slot', `Brak zdjęcia ${exercise.name}`)}
            <div class="detail-panel" style="padding:12px;">
              <div class="exercise-title" style="margin-bottom:10px;">${exercise.name}</div>
              <div class="detail-stats">
                <div class="stat-chip"><div class="label">Serie</div><div class="value">${exercise.completedSets}/${exercise.plannedSets}</div></div>
                <div class="stat-chip"><div class="label">Powtórzenia / czas</div><div class="value">${escapeHtml(exercise.reps || '—')}</div></div>
                <div class="stat-chip"><div class="label">Waga</div><div class="value">${escapeHtml(exercise.weight || '—')}</div></div>
                <div class="stat-chip"><div class="label">Aktywne</div><div class="value">${exercise.active ? 'tak' : 'nie'}</div></div>
                <div class="stat-chip"><div class="label">Przerwa</div><div class="value">${exercise.restEnabled ? '60 s' : 'wyłączona'}</div></div>
                <div class="stat-chip"><div class="label">Pozostało</div><div class="value">${Math.max(0, exercise.plannedSets - exercise.completedSets)}</div></div>
              </div>
            </div>
          </div>
          <div>
            <p class="toolbar-title" style="margin-bottom:8px;">Zdjęcia pomocnicze</p>
            ${exercise.helperImages?.length ? `<div class="helper-grid">${exercise.helperImages.map((image, idx) => renderImageSlot(image, `${exercise.name} pomoc ${idx + 1}`, 'helper-slot', 'Brak zdjęcia pomocniczego')).join('')}</div>` : '<div class="no-helper">Brak zdjęć pomocniczych. Możesz dodać je w edycji ćwiczenia.</div>'}
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderImageSlot(src, alt, cls, fallback) {
  return `
    <div class="${cls}" data-fallback="${escapeHtml(fallback)}">
      <img src="${escapeAttribute(src)}" alt="${escapeAttribute(alt)}" loading="lazy" />
    </div>
  `;
}

function renderExerciseCard(exercise) {
  const classes = ['exercise-card'];
  if (!exercise.active) classes.push('inactive');
  else if (exercise.completedSets >= exercise.plannedSets) classes.push('finished');
  if (state.workout?.selectedExerciseId === exercise.id) classes.push('current');

  return `
    <button class="${classes.join(' ')}" data-action="open-exercise" data-exercise-id="${exercise.id}">
      ${renderImageSlot(exercise.image, exercise.name, 'thumb-slot', `Brak ${exercise.id}.jpg`)}
      <div class="exercise-meta">
        <div class="exercise-title">${exercise.name}</div>
        <div class="exercise-sub">${escapeHtml(exercise.reps)} · ${exercise.plannedSets} ser. ${exercise.weight ? `· ${escapeHtml(exercise.weight)}` : ''}</div>
        <div class="exercise-sub">${exercise.restEnabled ? 'przerwa 60 s' : 'bez licznika przerwy'}${exercise.active ? '' : ' · wyłączone'}</div>
      </div>
      <div class="exercise-progress">
        <div class="progress-main"><span class="progress-done">${exercise.completedSets}</span>/<span>${exercise.plannedSets}</span></div>
        <div class="exercise-sub"><span class="progress-left">${Math.max(0, exercise.plannedSets - exercise.completedSets)}</span> do końca</div>
      </div>
    </button>
  `;
}

function renderTopPanel(progress, buttonMode, buttonLabel, detail = false) {
  const elapsed = formatElapsedWorkout();
  return `
    <div class="top-panel">
      <div class="counter-stack">
        <div class="counter-box green">
          <div class="counter-number">${progress.done}</div>
          <div class="counter-label">serii wykonanych</div>
        </div>
        <div class="counter-box red">
          <div class="counter-number">${progress.left}</div>
          <div class="counter-label">serii pozostało</div>
        </div>
      </div>
      <div class="action-side">
        <button class="series-action ${buttonMode}" data-action="confirm-series">${buttonLabel}</button>
        <div class="timer-chip ${elapsed ? '' : 'hidden'}">${elapsed || '0:00'}</div>
      </div>
    </div>
  `;
}

function renderCelebration() {
  const isWorkout = state.celebration?.type === 'workout';
  return `
    <div class="celebration">
      <div class="emoji">${isWorkout ? '🏁' : '💥'}</div>
      <div class="headline">${isWorkout ? 'Trening ukończony' : 'Ćwiczenie zaliczone'}</div>
      <div class="sub">${isWorkout ? 'Historia została uzupełniona po 3 sekundach.' : 'Wracam do listy ćwiczeń za moment.'}</div>
    </div>
  `;
}

function renderDetailEditModal() {
  const exercise = state.detailEditDraft;
  if (!exercise) return '';
  return `
    <div class="overlay">
      <div class="modal-panel">
        <div class="detail-toolbar">
          <button class="small-icon-btn red" data-action="detail-edit-cancel">✖️</button>
          <p class="toolbar-title">Edycja ćwiczenia</p>
          <button class="small-icon-btn green" data-action="detail-edit-save">✔️</button>
        </div>
        <div class="form-grid">
          <div class="field">
            <label>Nazwa</label>
            <input type="text" value="${escapeHtml(exercise.name)}" data-detail-field="name" />
          </div>
          <div class="field">
            <label>Powtórzenia / czas</label>
            <input type="text" value="${escapeHtml(exercise.reps)}" data-detail-field="reps" />
          </div>
          <div class="field">
            <label>Liczba serii</label>
            <input type="number" min="1" value="${exercise.plannedSets}" data-detail-field="plannedSets" />
          </div>
          <div class="field">
            <label>Waga</label>
            <input type="text" value="${escapeHtml(exercise.weight)}" data-detail-field="weight" />
          </div>
          <div class="field">
            <label>Ścieżka zdjęcia głównego</label>
            <input type="text" value="${escapeHtml(exercise.image)}" data-detail-field="image" />
          </div>
          <div class="field">
            <label>Zdjęcia pomocnicze</label>
            <textarea data-detail-field="helperImages">${escapeHtml((exercise.helperImages || []).join('\n'))}</textarea>
          </div>
          <div class="switch-row">
            <span>Aktywne</span>
            <input type="checkbox" ${exercise.active ? 'checked' : ''} data-detail-field="active" />
          </div>
          <div class="switch-row">
            <span>Odliczanie przerwy</span>
            <input type="checkbox" ${exercise.restEnabled ? 'checked' : ''} data-detail-field="restEnabled" />
          </div>
        </div>
      </div>
    </div>
  `;
}

function bindCommonEvents() {
  document.querySelector('[data-action="start-workout"]')?.addEventListener('click', (event) => {
    triggerAnimatedAction(event.currentTarget, startWorkout);
  });

  document.querySelector('[data-action="open-editor"]')?.addEventListener('click', (event) => {
    triggerAnimatedAction(event.currentTarget, openExerciseEditor);
  });

  document.querySelector('[data-action="history-edit-start"]')?.addEventListener('click', startHistoryEdit);
  document.querySelector('[data-action="history-edit-cancel"]')?.addEventListener('click', cancelHistoryEdit);
  document.querySelector('[data-action="history-edit-save"]')?.addEventListener('click', saveHistoryEdit);
  document.querySelector('[data-action="install-pwa"]')?.addEventListener('click', installPwa);

  document.querySelectorAll('[data-history-index]').forEach((input) => {
    input.addEventListener('change', (event) => updateHistoryDraft(Number(event.currentTarget.dataset.historyIndex), event.currentTarget.value));
  });

  document.querySelector('[data-action="editor-cancel"]')?.addEventListener('click', cancelExerciseEditor);
  document.querySelector('[data-action="editor-save"]')?.addEventListener('click', saveExerciseEditor);
  document.querySelectorAll('[data-editor-index]').forEach((input) => {
    const index = Number(input.dataset.editorIndex);
    const field = input.dataset.editorField;
    const handler = () => updateExerciseDraft(index, field, input.type === 'checkbox' ? input.checked : input.value);
    input.addEventListener('change', handler);
    if (input.tagName === 'TEXTAREA' || input.type === 'text' || input.type === 'number') {
      input.addEventListener('input', handler);
    }
  });

  document.querySelectorAll('[data-action="open-exercise"]').forEach((button) => {
    button.addEventListener('click', () => openExercise(Number(button.dataset.exerciseId)));
  });
  document.querySelector('[data-action="back-to-list"]')?.addEventListener('click', backToList);
  document.querySelector('[data-action="confirm-series"]')?.addEventListener('click', confirmSeries);
  document.querySelector('[data-action="detail-edit"]')?.addEventListener('click', openDetailEdit);
  document.querySelector('[data-action="detail-edit-cancel"]')?.addEventListener('click', closeDetailEdit);
  document.querySelector('[data-action="detail-edit-save"]')?.addEventListener('click', saveDetailEdit);
  document.querySelectorAll('[data-detail-field]').forEach((input) => {
    const field = input.dataset.detailField;
    const handler = () => updateDetailDraft(field, input.type === 'checkbox' ? input.checked : input.value);
    input.addEventListener('change', handler);
    if (input.tagName === 'TEXTAREA' || input.type === 'text' || input.type === 'number') {
      input.addEventListener('input', handler);
    }
  });
}

function bindImageFallbacks() {
  document.querySelectorAll('.thumb-slot img, .main-image-slot img, .helper-slot img').forEach((img) => {
    img.addEventListener('error', () => {
      img.parentElement?.classList.add('broken');
    }, { once: true });
  });
}

function installPwa() {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  deferredInstallPrompt.userChoice.finally(() => {
    deferredInstallPrompt = null;
    render();
  });
}

function ensureUiTicker() {
  if (uiInterval) return;
  uiInterval = window.setInterval(() => {
    const restSeconds = getRemainingRestSeconds();
    if (state.workout?.restEndsAt && restSeconds <= 0) {
      setState((draft) => {
        if (draft.workout) draft.workout.restEndsAt = null;
        return draft;
      }, { persistState: true, rerender: true });
      return;
    }

    if (state.workout?.workoutStartExactMs || state.workout?.restEndsAt) {
      render();
    }
  }, 500);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function escapeAttribute(value) {
  return escapeHtml(value).replaceAll("'", '&#39;');
}

maybeRegisterServiceWorker();
render();
