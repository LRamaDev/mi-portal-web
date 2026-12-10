(() => {
  'use strict';

  const APP_VERSION = 4;
  const STORAGE_KEY = 'ingreso-belgrano-monserrat-v1';
  const ACTIVE_MODE_KEY = 'ingreso-active-profile-v1';
  const ACTIVE_VIEW_KEY = 'ingreso-active-view-v1';
  const DAY_MS = 86400000;
  const REPEAT_COOLDOWN_DAYS = 7;
  const DEFAULT_STATE = {
    version: APP_VERSION,
    updatedAt: 0,
    dailyExerciseLog: {},
    profiles: {
      p1: { name: 'Perfil 1', progress: {}, history: [], evidence: [], pendingEvidence: [], sessions: 0 },
      p2: { name: 'Perfil 2', progress: {}, history: [], evidence: [], pendingEvidence: [], sessions: 0 }
    }
  };

  let state = loadLocalState();
  let skills = [];
  let exercises = [];
  let skillsById = new Map();
  let activeMode = null;
  window.IngresoNewsContext=()=>['p1','p2'].includes(activeMode)?(window.INGRESO_ACCESS_MODE==='visitor'?'ingreso-visitante':'ingreso-familiar')+':'+activeMode:null;
  let session = null;
  let supa = null;
  let authUser = null;
  let syncTimer = null;
  // Módulos finales: cliente existente, sin exponer claves adicionales.
  window.IngresoFinalSession=()=>window.INGRESO_ACCESS_MODE==='family'&&supa&&authUser?{client:supa,userId:authUser.id}:null;
  function notifyFinalAuth(){setTimeout(()=>window.dispatchEvent(new Event('ingreso:final-auth')),0);}
  let recommendedArea = null;
  let saveReminderPending = false;
  let visitMetricsRequest = 0;
  let screenExamOpen = null;
  let screenExamQuestions = Object.create(null);
  let saturdayReviewOpen = null;
  let sundayLanguageOpen = null;
  let saturdayExtraOpen = null;

  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];

  // Delegación permanente: evita que un selector de un solo elemento rompa todos
  // los accesos a desafíos, aunque cambie la ubicación de los botones.
  document.addEventListener('click', event => {
    const button = event.target?.closest?.('[data-start-fractions], [data-start-model], [data-start-ortho], [data-start-check]');
    if (!button || button.disabled) return;
    event.preventDefault();
    if (button.hasAttribute('data-start-fractions')) startFractionChallenges();
    else if (button.hasAttribute('data-start-ortho')) startOrthographyChallenges(button.dataset.startOrtho);
    else if (button.hasAttribute('data-start-check')) {
      const [area,phase]=String(button.dataset.startCheck||'').split(':');
      startCheckChallenges(area,phase);
    } else startModelChallenges(button.dataset.startModel);
  });

  document.addEventListener('DOMContentLoaded', init);

  async function init() {
    try {
      // La URL cambia con la versión: evita que un service worker anterior entregue
      // habilidades sin videos durante la primera visita tras una actualización.
      const releaseVersion = document.querySelector('meta[name="app-version"]')?.content || '6.60.14';
      const [skillsData, exerciseData] = await Promise.all([
        fetch(`./data/habilidades.json?v=${encodeURIComponent(releaseVersion)}`, { cache: 'no-store' }).then(r => { if (!r.ok) throw new Error('habilidades'); return r.json(); }),
        fetch('./data/ejercicios.json').then(r => { if (!r.ok) throw new Error('ejercicios'); return r.json(); })
      ]);
      skills = skillsData.habilidades || [];
      exercises = exerciseData.ejercicios || [];
      skillsById = new Map(skills.map(s => [s.id, s]));
      rebuildPedagogySnapshots();
    } catch (error) {
      console.error(error);
      toast('No se pudieron cargar los contenidos. Recargá la página.');
    }

    bindUI();
    refreshGateNames();
    restoreActiveContext();
    setupSupabase();
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js?v=6.60.14').catch(() => {});
  }

  function bindUI() {
    $$('.profile-card').forEach(btn => btn.addEventListener('click', () => enterProfile(btn.dataset.profile)));
    $('#profile-switch').addEventListener('click', leaveProfile);
    $('#active-profile').addEventListener('click', leaveProfile);
    $$('[data-nav]').forEach(btn => btn.addEventListener('click', e => { e.preventDefault(); navigate(btn.dataset.nav); }));
    $('#start-recommended').addEventListener('click', startRecommended);
    document.addEventListener('click',handleWeekClick);
    $('#week-plan-content')?.addEventListener('input',handleScreenExamInput);
    $('#week-plan-content')?.addEventListener('change',handleSaturdayRemedialRead);
    $('#week-plan-content')?.addEventListener('change',handleSaturdayExtraRead);
    $('#week-plan-content')?.addEventListener('change',handleSecondMockReady);
    $('#week-plan-content')?.addEventListener('change',handleSundayLanguageRead);
    $('#week-day-select')?.addEventListener('change',event=>{selectedWeekDate=event.target.value;renderWeekPlan();});
    // Los accesos a Desafíos se atienden por delegación en document:
    // no dependen de la ubicación de las tarjetas ni de que bindUI llegue hasta aquí.
    $('#start-diagnostic').addEventListener('click', () => startSession({ type: 'diagnostico', area: 'all', origin: 'manual' }));
    $$('[data-practice]').forEach(btn => btn.addEventListener('click', () => startSession({ type: 'practica', area: btn.dataset.practice, origin: 'manual' })));
    function openWrittenExam(school,area){
      if(school!=='belgrano'){toast('La etapa Monserrat quedó cerrada. Elegí un simulacro del Belgrano.');return;}
      if(!['p1','p2'].includes(activeMode)){toast('Elegí un perfil individual para realizar el simulacro.');return;}
      const host=$('#belgrano-path-content');if(!host)return;
      host.dataset.openExam=school+'-'+area;navigate('belgrano');
    }
    document.addEventListener('ingreso:open-written-exam',event=>openWrittenExam(event.detail?.school,event.detail?.area));
    $$('[data-sim-school]').forEach(btn=>btn.addEventListener('click',()=>openWrittenExam(btn.dataset.simSchool,btn.dataset.simArea)));
    $$('[data-skill-filter]').forEach(btn => btn.addEventListener('click', () => {
      $$('[data-skill-filter]').forEach(x => x.classList.remove('active'));
      btn.classList.add('active');
      renderSkills(btn.dataset.skillFilter);
    }));
    $('#skill-search-input')?.addEventListener('input',()=>renderSkills());
    $('#skill-search-subject')?.addEventListener('change',()=>renderSkills());
    $('#skill-search-state')?.addEventListener('change',()=>renderSkills());
    $('#skill-search-clear')?.addEventListener('click',()=>{
      const input=$('#skill-search-input');
      if(!input)return;
      input.value='';
      renderSkills();
      input.focus();
    });
    $('#skill-filters-reset')?.addEventListener('click',()=>{
      const input=$('#skill-search-input'),subject=$('#skill-search-subject'),status=$('#skill-search-state');
      if(input)input.value='';
      if(subject)subject.value='all';
      if(status)status.value='all';
      $$('[data-skill-filter]').forEach(btn=>btn.classList.toggle('active',btn.dataset.skillFilter==='all'));
      renderSkills('all');
    });
    $('#save-profile-names').addEventListener('click', saveProfileNames);
    $('#close-exercise').addEventListener('click', () => closeExercise(true));
    $('#hint-button').addEventListener('click', showHint);
    $('#check-answer').addEventListener('click', checkCurrentAnswer);
    $('#next-exercise').addEventListener('click', nextExercise);
    $('#sign-in').addEventListener('click', signIn);
    $('#sign-up').addEventListener('click', signUp);
    $('#sign-out').addEventListener('click', signOut);
    $('#save-progress-now').addEventListener('click', saveProgressNow);
    $('#save-reminder-later').addEventListener('click', closeSaveReminder);
    $('#video-library').addEventListener('click', handleVideoAction);
    $('#skills-container').addEventListener('click', handleSkillResourceAction);
    $('#family-tutoring-panel').addEventListener('click', event => {
      if (event.target.closest('[data-nav="videos"]')) navigate('videos');
    });
    $('#exercise-dialog').addEventListener('cancel', e => { e.preventDefault(); closeExercise(true); });
    window.addEventListener('ingreso:remote-state-updated', refreshStateFromStorage);
    window.addEventListener('storage', event => { if (event.key === STORAGE_KEY) refreshStateFromStorage(); });
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', () => saveState());
  }

  function cloneDefault() { return JSON.parse(JSON.stringify(DEFAULT_STATE)); }

  function hydrateState(raw) {
    const base = cloneDefault();
    const parsed = raw && typeof raw === 'object' ? raw : {};
    return {
      ...base,
      ...parsed,
      version: APP_VERSION,
      dailyExerciseLog: normalizeDailyExerciseLog(parsed.dailyExerciseLog),
      profiles: {
        p1: { ...base.profiles.p1, ...(parsed.profiles?.p1 || {}), progress: { ...(parsed.profiles?.p1?.progress || {}) }, history: [...(parsed.profiles?.p1?.history || [])], evidence: [...(parsed.profiles?.p1?.evidence || [])], pendingEvidence: [...(parsed.profiles?.p1?.pendingEvidence || [])] },
        p2: { ...base.profiles.p2, ...(parsed.profiles?.p2 || {}), progress: { ...(parsed.profiles?.p2?.progress || {}) }, history: [...(parsed.profiles?.p2?.history || [])], evidence: [...(parsed.profiles?.p2?.evidence || [])], pendingEvidence: [...(parsed.profiles?.p2?.pendingEvidence || [])] }
      }
    };
  }

  function loadLocalState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? hydrateState(JSON.parse(raw)) : cloneDefault();
    } catch {
      return cloneDefault();
    }
  }

  function normalizeDailyExerciseLog(raw) {
    const log = raw && typeof raw === 'object' ? raw : {};
    const cutoff = new Date(); cutoff.setDate(cutoff.getDate() - (REPEAT_COOLDOWN_DAYS + 1));
    return Object.fromEntries(Object.entries(log)
      .filter(([day, rows]) => /^\d{4}-\d{2}-\d{2}$/.test(day) && new Date(`${day}T00:00:00`).getTime() >= cutoff.getTime() && rows && typeof rows === 'object')
      .map(([day, rows]) => [day, {
        p1: Array.isArray(rows.p1) ? [...new Set(rows.p1.map(String))] : [],
        p2: Array.isArray(rows.p2) ? [...new Set(rows.p2.map(String))] : []
      }]));
  }

  function localDayKey(timestamp = Date.now()) {
    const date = new Date(timestamp);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }

  function usedExerciseIdsRecently(ids, now = Date.now()) {
    const cutoff = now - REPEAT_COOLDOWN_DAYS * DAY_MS;
    const used = new Set();
    Object.entries(state.dailyExerciseLog || {}).forEach(([day, rows]) => {
      const timestamp = new Date(`${day}T00:00:00`).getTime();
      if (Number.isNaN(timestamp) || timestamp < cutoff) return;
      ids.forEach(id => (rows[id] || []).forEach(exerciseId => used.add(exerciseId)));
    });
    return used;
  }

  function markExerciseUsedToday(profileId, exerciseId) {
    if (!['p1', 'p2'].includes(profileId) || !exerciseId) return;
    const day = localDayKey();
    state.dailyExerciseLog ||= {};
    state.dailyExerciseLog[day] ||= { p1: [], p2: [] };
    const used = state.dailyExerciseLog[day][profileId] ||= [];
    if (!used.includes(exerciseId)) used.push(exerciseId);
    state.dailyExerciseLog = normalizeDailyExerciseLog(state.dailyExerciseLog);
  }

  function saveState({ sync = true } = {}) {
    state.version = APP_VERSION;
    state.updatedAt = Date.now();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    if (sync && authUser && supa) queueRemoteSync();
  }

  function queueRemoteSync() {
    clearTimeout(syncTimer);
    syncTimer = setTimeout(syncRemoteState, 700);
  }

  function refreshGateNames() {
    $('#gate-name-p1').textContent = state.profiles.p1.name;
    $('#gate-name-p2').textContent = state.profiles.p2.name;
    $('#profile-name-p1').value = state.profiles.p1.name;
    $('#profile-name-p2').value = state.profiles.p2.name;
  }

  function readSessionValue(key) {
    try { return sessionStorage.getItem(key); } catch { return null; }
  }

  function writeSessionValue(key, value) {
    try {
      if (value === null || value === undefined || value === '') sessionStorage.removeItem(key);
      else sessionStorage.setItem(key, String(value));
    } catch {}
  }

  function restoreActiveContext() {
    // El invitado tiene un único recorrido, aislado del de la cuenta familiar.
    // No depende de la selección anterior ni ve las tarjetas de Perfil 1/2.
    if (window.INGRESO_ACCESS_MODE === 'visitor') {
      state.profiles.p1.name = 'Invitado';
      enterProfile('p1', { restore: false });
      return;
    }
    const savedMode = readSessionValue(ACTIVE_MODE_KEY);
    if (!['p1', 'p2', 'together'].includes(savedMode)) return;
    enterProfile(savedMode, { restore: true });
  }

  function enterProfile(mode, { restore = false } = {}) {
    if (!['p1', 'p2', 'together'].includes(mode) || (window.INGRESO_ACCESS_MODE === 'visitor' && mode !== 'p1')) return;
    if(activeMode!==mode)window.IngresoBelgrano?.reset($('#belgrano-path-content'));
    activeMode = mode;
    writeSessionValue(ACTIVE_MODE_KEY, mode);
    $('#profile-gate').hidden = true;
    $('#app-shell').hidden = false;
    updateActiveProfilePill();
    const savedView = restore ? readSessionValue(ACTIVE_VIEW_KEY) : null;
    navigate(savedView && document.querySelector(`.view[data-view="${savedView}"]`) ? savedView : (mode==='together'?'inicio':'belgrano'));
    renderAll();
    window.dispatchEvent(new CustomEvent('ingreso:profile-changed', { detail: { mode: activeMode, restored: restore } }));
  }

  function leaveProfile() {
    // En modo visitante no hay selección de perfiles: salir se hace desde el botón superior.
    if (window.INGRESO_ACCESS_MODE === 'visitor') return;
    if (session) closeExercise(false);
    window.IngresoFractionChallenges?.close();
    $('#video-library').querySelectorAll('iframe').forEach(frame => frame.remove());
    window.IngresoBelgrano?.reset($('#belgrano-path-content'));
    activeMode = null;
    writeSessionValue(ACTIVE_MODE_KEY, null);
    writeSessionValue(ACTIVE_VIEW_KEY, null);
    $('#app-shell').hidden = true;
    $('#profile-gate').hidden = false;
    refreshGateNames();
    window.dispatchEvent(new CustomEvent('ingreso:profile-changed', { detail: { mode: null } }));
  }

  function refreshStateFromStorage() {
    const previousMode = activeMode;
    state = loadLocalState();
    if (window.INGRESO_ACCESS_MODE === 'visitor') state.profiles.p1.name = 'Invitado';
    rebuildPedagogySnapshots();
    refreshGateNames();
    if (previousMode) {
      activeMode = previousMode;
      updateActiveProfilePill();
      renderAll({ preserveVideoPlayer: true });
    }
  }

  function skillMaxDifficulty(skillId) {
    const values = exercises.filter(exercise => exercise.habilidad === skillId).map(exercise => Number(exercise.dificultad || 1));
    return values.length ? Math.max(...values) : 4;
  }

  function rebuildPedagogySnapshots() {
    const engine = window.IngresoPedagogy;
    if (!engine) return false;
    let changed = false;
    ['p1', 'p2'].forEach(profileId => {
      const profile = state.profiles[profileId];
      profile.evidence ||= [];
      profile.pendingEvidence ||= [];
      const skillIds = new Set([
        ...Object.keys(profile.progress || {}),
        ...profile.evidence.map(event => event?.skillId).filter(Boolean)
      ]);
      skillIds.forEach(skillId => {
        const before = JSON.stringify(profile.progress[skillId]?.pedagogy || null);
        engine.ensureAnalysis(profile, skillId, { maxDifficulty: skillMaxDifficulty(skillId) });
        if (JSON.stringify(profile.progress[skillId]?.pedagogy || null) !== before) changed = true;
      });
    });
    if (changed) localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return changed;
  }

  function skillAnalysis(profileId, skillId) {
    const engine = window.IngresoPedagogy;
    const profile = state.profiles[profileId];
    if (!engine || !profile) return null;
    return engine.ensureAnalysis(profile, skillId, { maxDifficulty: skillMaxDifficulty(skillId) });
  }

  function analysisFeedback(analysis) {
    return analysis?.qualitative || 'Todavía no trabajamos suficiente este tema.';
  }

  function learnerStatusShort(analysis) {
    if (!analysis || analysis.state === 'sin_evidencia') return 'Por descubrir';
    if (analysis.state === 'explorando') return analysis.trend === 'mejorando' ? 'Buen comienzo' : 'Empezando';
    if (analysis.state === 'en_desarrollo') {
      if (analysis.trend === 'mejorando') return 'Viene mejorando';
      if (analysis.trend === 'revisar') return 'Para practicar';
      return 'Avanzando';
    }
    if (analysis.state === 'consistente') return 'Muy bien';
    return 'Firme';
  }

  function analysisLevelClass(analysis) {
    const stateName = analysis?.state;
    if (stateName === 'consolidado' || stateName === 'consistente') return 'high';
    if (stateName === 'en_desarrollo') return 'mid';
    return stateName === 'sin_evidencia' ? 'unseen' : 'low';
  }

  function activeProfileIds() {
    if (activeMode === 'together') return ['p1', 'p2'];
    return activeMode ? [activeMode] : [];
  }

  function primaryProfileId() { return activeMode === 'p2' ? 'p2' : 'p1'; }

  function currentResponderId() {
    if (activeMode !== 'together') return primaryProfileId();
    return session?.jointTurn % 2 === 0 ? 'p1' : 'p2';
  }

  function updateActiveProfilePill() {
    const label = activeMode === 'together'
      ? `${state.profiles.p1.name} + ${state.profiles.p2.name}`
      : state.profiles[primaryProfileId()].name;
    $('#active-profile').textContent = label;
  }

  function navigate(view) {
    if (!view || (window.INGRESO_ACCESS_MODE === 'visitor' && view === 'familia')) return;
    if(view==='cierre'&&(window.INGRESO_ACCESS_MODE!=='family'||!['p1','p2','together'].includes(activeMode)))view='belgrano';
    if (activeMode) writeSessionValue(ACTIVE_VIEW_KEY, view);
    // Desmontar los reproductores detiene el audio al salir de la pestaña correspondiente.
    if(view!=='familia')window.IngresoBelgrano?.hidePaper?.();
    if (view !== 'videos') $('#video-library').querySelectorAll('iframe').forEach(frame => frame.remove());
    if (view !== 'contenidos') $('#skills-container').querySelectorAll('iframe').forEach(frame => frame.remove());
    $$('.view').forEach(v => v.classList.toggle('active', v.dataset.view === view));
    $$('.nav-button, .mobile-nav button').forEach(b => b.classList.toggle('active', b.dataset.nav === view));
    if (view === 'belgrano') renderBelgrano();
    if (view === 'contenidos') renderSkills($('.chip.active')?.dataset.skillFilter || 'all');
    if (view === 'desafios' && activeMode) refreshChallengeIndicators();
    if (view === 'progreso') renderProgress();
    if (view === 'videos') renderVideos();
    if (view === 'familia') renderFamily();
    window.dispatchEvent(new CustomEvent('ingreso:view-changed',{detail:{view}}));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderAll({ preserveVideoPlayer = false } = {}) {
    document.querySelectorAll('[data-family-cierre]').forEach(n=>{n.hidden=!(window.INGRESO_ACCESS_MODE==='family'&&['p1','p2','together'].includes(activeMode));});
    renderDashboard();
    renderSkills();
    if($('.view[data-view="belgrano"]')?.classList.contains('active'))renderBelgrano();
    renderProgress();
    if (!preserveVideoPlayer || !$('#video-library iframe')) renderVideos();
    renderFamily();
  }

  function renderDashboard() {
    const ids = activeProfileIds();
    const title = activeMode === 'together'
      ? `¡Hola, ${state.profiles.p1.name} y ${state.profiles.p2.name}!`
      : `¡Hola, ${state.profiles[primaryProfileId()].name}!`;
    $('#welcome-title').textContent = title;
    const needsDiagnostic = ids.some(id => !hasCompletedDiagnostic(id));
    $('#welcome-copy').textContent = needsDiagnostic
      ? 'Primero vamos a descubrir qué contenidos ya están firmes. El diagnóstico ajusta la dificultad según las respuestas.'
      : 'La práctica de hoy prioriza lo que cuesta, sostiene lo que está en desarrollo y repasa lo que ya está firme.';

    renderAreaStat('math', aggregateArea(ids, 'matematica'));
    renderAreaStat('lang', aggregateArea(ids, 'lengua'));
    const ownSessions = activeMode === 'together' ? 0 : (state.profiles[primaryProfileId()].sessions || 0);
    $('#stat-sessions').textContent = activeMode === 'together' ? 'Juntas' : ownSessions ? 'En marcha' : 'Empezando';
    renderPriorities(ids);
    renderNextStep(ids, needsDiagnostic);
    renderWeeklyMission(ids);
    renderBalanceCoach(needsDiagnostic ? null : balanceRecommendation());
    refreshChallengeIndicators();
  }

  function renderNextStep(ids, needsDiagnostic) {
    const button = $('#start-recommended');
    const copy = $('#next-step-copy');
    if (!button || !copy) return;
    if (needsDiagnostic) {
      recommendedArea = null;
      button.textContent = 'Empezar diagnóstico';
      copy.textContent = 'Siguiente paso: un diagnóstico breve para que las actividades se adapten a cada perfil.';
      return;
    }
    const balance = balanceRecommendation();
    if (balance) {
      recommendedArea = balance.area;
      button.textContent = `Practicar ${balance.area === 'lengua' ? 'Lengua' : 'Matemática'}`;
      copy.textContent = balance.message;
      return;
    }
    recommendedArea = null;
    const weakest = weakestSkillFor(ids);
    button.textContent = '¿Qué hago ahora?';
    copy.textContent = weakest
      ? `Siguiente paso: una práctica breve que va a priorizar ${weakest.nombre}.`
      : 'Siguiente paso: una práctica breve para consolidar lo que ya aprendiste.';
  }

  function balanceRecommendation() {
    if (activeMode === 'together') return null;
    const profile = state.profiles[primaryProfileId()];
    const sessions = (profile?.history || []).filter(item => item.type !== 'diagnostico' && ['matematica', 'lengua'].includes(item.area));
    const recent = sessions.filter(item => item.at >= weekStart());
    const lastTwo = sessions.slice(-2);
    const targetFor = area => area === 'matematica' ? 'lengua' : 'matematica';
    const label = area => area === 'lengua' ? 'Lengua' : 'Matemática';
    if (lastTwo.length === 2 && lastTwo.every(item => item.area === lastTwo[0].area) && lastTwo.every(item => localDayKey(item.at) === localDayKey())) {
      const area = targetFor(lastTwo[0].area);
      return { area, source: lastTwo[0].area, reason: 'today', message: `Ya hicieron dos sesiones seguidas de ${label(lastTwo[0].area)}. Para equilibrar, la próxima recomendación es ${label(area)}.` };
    }
    const math = recent.filter(item => item.area === 'matematica').length;
    const lang = recent.filter(item => item.area === 'lengua').length;
    if (math - lang >= 2) return { area: 'lengua', source: 'matematica', reason: 'week', message: 'Esta semana practicaste bastante más Matemática. Conviene alternar con Lengua.' };
    if (lang - math >= 2) return { area: 'matematica', source: 'lengua', reason: 'week', message: 'Esta semana practicaste bastante más Lengua. Conviene alternar con Matemática.' };
    return null;
  }

  function renderBalanceCoach(balance) {
    const coach = $('#balance-coach');
    if (!coach) return;
    if (!balance || balance.reason !== 'today') {
      coach.hidden = true;
      coach.innerHTML = '';
      return;
    }
    const source = balance.source === 'matematica' ? 'Matemática' : 'Lengua';
    const target = balance.area === 'lengua' ? 'Lengua' : 'Matemática';
    const icon = balance.area === 'lengua' ? '📚' : '➗';
    coach.hidden = false;
    coach.innerHTML = `<div class="balance-coach-icon" aria-hidden="true">${icon}</div><div><p class="eyebrow">Entrenamiento inteligente</p><h3>¡Cambio de materia!</h3><p>Ya practicaste bastante ${source} por hoy. En el ingreso vas a resolver Matemática y, enseguida, Lengua. Alternar ahora entrena a tu cabeza para cambiar de números y procedimientos a leer, comprender y escribir.</p><p class="balance-coach-prompt">¿Probamos una práctica breve de ${target}?</p><button class="secondary-button" type="button">Practicar ${target}</button></div>`;
    coach.querySelector('button').addEventListener('click', () => startSession({ type: 'practica', area: balance.area }));
  }

  function weekStart(timestamp = Date.now()) {
    const date = new Date(timestamp);
    const day = date.getDay() || 7;
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - day + 1);
    return date.getTime();
  }

  function renderWeeklyMission(ids) {
    const container = $('#weekly-mission');
    if (!container || !ids.length) return;
    if (activeMode === 'together') {
      container.innerHTML = '<div class="weekly-mission-icon" aria-hidden="true">✦</div><div><p class="eyebrow">Constancia</p><h3>Sesión compartida</h3><p>Alternen los turnos y dejen que cada respuesta quede en su propio recorrido.</p></div>';
      return;
    }
    const start = weekStart();
    const completed = (state.profiles[primaryProfileId()].history || []).filter(item => item.at >= start).length;
    const target = 3;
    const done = completed >= target;
    const title = done ? 'Misión de la semana cumplida' : completed ? 'Misión en marcha' : 'Empezá tu misión semanal';
    const message = done
      ? '¡Muy bien! Ya sostuviste una buena continuidad esta semana.'
      : 'Seguí alternando prácticas, repasos y simulacros. La constancia vale más que hacer todo de una vez.';
    container.innerHTML = `<div class="weekly-mission-icon" aria-hidden="true">✦</div><div><p class="eyebrow">Constancia</p><h3>${title}</h3><p>${message}</p></div>`;
  }

  function renderAreaStat(suffix, summary) {
    const main = $(`#stat-${suffix}`);
    const note = $(`#stat-${suffix}-note`);
    if (activeMode === 'together') {
      main.textContent = 'Práctica compartida';
      note.textContent = 'Cada perfil conserva su recorrido por separado';
      return;
    }
    if (!summary.seen) {
      main.textContent = 'Por descubrir';
      note.textContent = 'El diagnóstico va a dar las primeras pistas';
      return;
    }
    main.textContent = summary.label;
    note.textContent = summary.message;
  }

  function renderPriorities(ids) {
    const container = $('#priority-list');
    if (activeMode === 'together') {
      container.innerHTML = '<div class="priority-item"><div><strong>Práctica compartida</strong><small>La app alterna contenidos sin mostrar ni comparar el recorrido individual de cada perfil.</small></div><span class="level unseen">Juntas</span></div>';
      return;
    }
    const ranked = skills
      .map(skill => ({ skill, summary: aggregateSkill(ids, skill.id) }))
      .filter(row => row.summary.attempts > 0)
      .sort((a, b) => pedagogyPriority(a.summary.pedagogy) - pedagogyPriority(b.summary.pedagogy))
      .slice(0, 6);

    if (!ranked.length) {
      container.innerHTML = '<div class="priority-item"><div><strong>Todavía no hay diagnóstico</strong><small>Empezá con una sesión inicial para construir el mapa de fortalezas.</small></div><span class="level unseen">Por descubrir</span></div>';
      return;
    }

    container.innerHTML = ranked.map(({ skill, summary }) => `
      <div class="priority-item">
        <div><strong>${escapeHtml(skill.nombre)}</strong><small>${escapeHtml(analysisFeedback(summary.pedagogy))}</small></div>
        <span class="level ${analysisLevelClass(summary.pedagogy)}">${escapeHtml(learnerStatusShort(summary.pedagogy))}</span>
      </div>`).join('');
  }

  // Consulta local sobre los temas, sin alterar datos ni progreso.
  function normalizeSkillSearch(value){
    return String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'')
      .toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  }
  function skillMatchesQuery(skill,rawQuery){
    const q=normalizeSkillSearch(rawQuery);
    if(!q)return true;
    const geometry=normalizeSkillSearch(skill.grupo)==='geometria';
    const pieces=[skill.nombre,skill.grupo,skill.area,skill.id,skill.descripcion||'',
      ...(skill.terminos_busqueda||[]),
      ...(geometry?['figura','figuras','figuras geometricas','geometria','geometrico','geometricas']:[])];
    const terms=normalizeSkillSearch(pieces.join(' ')).split(/\s+/).filter(Boolean);
    return q.split(/\s+/).every(token=>terms.some(term=>
      term===token||term.startsWith(token)||
      (token.length>=4&&term.length>=4&&token.startsWith(term))));
  }
  // Un filtro no modifica el diagnóstico ni recalcula puntajes.
  // Estado pedagógico del perfil individual; nunca combinar perfiles en modo juntas.
  function filterSkillStage(skill,stage){
    if(stage==='all')return true;
    if(!['p1','p2'].includes(activeMode))return false;
    const current=skillAnalysis(activeMode,skill.id)?.state||'sin_evidencia';
    return current===stage;
  }
  function renderSkills(filter=$('.chip.active')?.dataset.skillFilter||'all'){
    const container=$('#skills-container');
    if(!container)return;
    const query=$('#skill-search-input')?.value||'';
    const subject=$('#skill-search-subject')?.value||'all';
    const stateSelector=$('#skill-search-state');
    const individualMode=activeMode==='p1'||activeMode==='p2';
    // Sin perfil individual no se consultan estados ni se compara a las chicas.
    if(stateSelector){
      stateSelector.disabled=!individualMode;
      if(!individualMode)stateSelector.value='all';
    }
    const stateFilter=individualMode?(stateSelector?.value||'all'):'all';
    const matching=skills.filter(skill=>skillMatchesFilter(skill,filter)
      &&(subject==='all'||skill.area===subject)
      &&skillMatchesQuery(skill,query)
      &&(stateFilter==='all'||filterSkillStage(skill,stateFilter)));
    const panels=['matematica','lengua'].map(area=>{
      const rows=matching.filter(s=>s.area===area);
      if(!rows.length)return '';
      const groups=groupBy(rows,'grupo');
      const groupHtml=Object.entries(groups).map(([group,list])=>
        '<div class="skill-section"><h3>'+escapeHtml(group)+'</h3><div class="skill-grid">'+
        list.map(skillCardHtml).join('')+'</div></div>').join('');
      return '<section><div class="page-heading"><p class="eyebrow">'+
        (area==='matematica'?'Matemática':'Lengua')+'</p></div>'+groupHtml+'</section>';
    }).join('');
    container.innerHTML=panels||'<p class="skill-empty">No encontramos temas con esta combinación. Probá quitar algún filtro o tocar «Limpiar filtros».</p>';
    const summary=$('#skill-search-summary');
    if(summary)summary.textContent=matching.length+' '+(matching.length===1?'tema encontrado':'temas encontrados')+
      (filter==='monserrat'?' · Incluye los temas comunes al Monserrat':
       filter==='belgrano'?' · Incluye los temas comunes al Belgrano':'');
    const clear=$('#skill-search-clear');
    if(clear)clear.hidden=!query;
    const reset=$('#skill-filters-reset');
    if(reset)reset.hidden=!(query||filter!=='all'||subject!=='all'||stateFilter!=='all');
    const stateHelp=$('#skill-search-state-help');
    if(stateHelp)stateHelp.textContent=individualMode?
      'Se filtra según la evidencia de tu perfil, no por una nota.':
      'El filtro de avance solo está disponible en un perfil individual.';
  }
  function skillMatchesFilter(skill,filter){
    if(filter==='all')return skill.colegios.includes('comun')||skill.colegios.includes('belgrano');
    if(filter==='comun')return skill.colegios.includes('comun');
    // Seleccionar un colegio muestra también el tronco común.
    return skill.colegios.includes(filter)||skill.colegios.includes('comun');
  }
  function validSkillVideos(skill) {
    return (skill?.videos || []).filter(video => /^[\w-]{11}$/.test(video.id));
  }

  function skillCardHtml(skill) {
    const ids = activeProfileIds();
    const summary = ids.length ? aggregateSkill(ids, skill.id) : { attempts: 0, pedagogy: null };
    const badges = skill.colegios.includes('comun')
      ? '<span class="school-badge">Común a ambos</span>'
      : skill.colegios.map(c => `<span class="school-badge ${c}">${capitalize(c)}</span>`).join('');
    const videos = validSkillVideos(skill);
    const videoButton = videos.length
      ? `<button class="text-button skill-video-link" data-skill-video="${escapeHtml(skill.id)}" data-video-id="${videos[0].id}" type="button">▷ Ver video acá</button>`
      : '';
    const practiceButton = `<button class="text-button skill-practice-link" data-skill-practice="${escapeHtml(skill.id)}" type="button">Practicar este tema →</button>`;
    const stage = videos.length ? '<div class="skill-video-stage" data-skill-video-stage hidden></div>' : '';
    const description = skill.descripcion ? '<p class="skill-description">'+escapeHtml(skill.descripcion)+'</p>' : '';
    const status = activeMode === 'together'
      ? '<span class="level unseen">Disponible</span>'
      : `<span class="level ${analysisLevelClass(summary.pedagogy)}">${escapeHtml(learnerStatusShort(summary.pedagogy))}</span>`;
    return `<article class="skill-card" data-skill-card="${escapeHtml(skill.id)}"><div class="skill-card-top"><strong>${escapeHtml(skill.nombre)}</strong>${status}</div>${description}<div class="school-badges">${badges}</div><div class="skill-resource-actions">${videoButton}${window.AulaTips?.has(skill.id)?`<button class="secondary-button" type="button" data-tip-id="${escapeHtml(skill.id)}">Tip rápido</button>`:""}${practiceButton}</div>${stage}</article>`;
  }

  function handleSkillResourceAction(event) {
    const videoButton = event.target.closest('[data-skill-video]');
    const practiceButton = event.target.closest('[data-skill-practice]');
    if (videoButton) {
      const skillId = videoButton.dataset.skillVideo;
      const videoId = videoButton.dataset.videoId;
      const video = videoForProfile(skillId, null, videoId);
      if (!video) return;
      const card = videoButton.closest('[data-skill-card]');
      const stage = card?.querySelector('[data-skill-video-stage]');
      if (!stage) return;
      $('#skills-container').querySelectorAll('iframe').forEach(frame => frame.remove());
      $('#skills-container').querySelectorAll('[data-skill-video-stage]').forEach(node => { node.hidden = true; node.innerHTML = ''; });
      const frame = document.createElement('iframe');
      frame.src = `https://www.youtube-nocookie.com/embed/${video.id}?rel=0`;
      frame.title = `Video: ${skillsById.get(skillId)?.nombre || 'tema'}`;
      frame.loading = 'lazy';
      frame.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share';
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.allowFullscreen = true;
      stage.append(frame);
      const link = document.createElement('a');
      link.className = 'skill-video-external';
      link.href = 'https://www.youtube.com/watch?v=' + video.id;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = '↗ Abrir en YouTube';
      stage.append(link);
      stage.hidden = false;
      activeProfileIds().forEach(id => recordVideoEvent(id, skillId, video.id, 'view'));
    }
    if (practiceButton) {
      const skillId = practiceButton.dataset.skillPractice;
      const skill = skillsById.get(skillId);
      if (!skill) return;
      startSession({ type: 'practica', area: skill.area, skillId, origin: 'contenidos' });
    }
  }
  function renderProgress() {
    const ids = activeProfileIds();
    if (!ids.length) return;

    if (activeMode === 'together') {
      $('#progress-summary').innerHTML = '<article class="stat-card"><small>Recorrido individual</small><strong>Se mantiene privado</strong><span>En modo juntas no mostramos avances de un perfil al otro.</span></article>';
      $('#progress-detail').innerHTML = '<section class="progress-group"><h3>Estudiar juntas</h3><p>La práctica compartida alterna turnos, pero cada respuesta sigue alimentando solamente el recorrido de quien respondió.</p></section>';
      return;
    }

    const math = aggregateArea(ids, 'matematica');
    const lang = aggregateArea(ids, 'lengua');
    $('#progress-summary').innerHTML = `
      <article class="stat-card"><small>Matemática</small><strong>${escapeHtml(math.label)}</strong><span>${escapeHtml(math.message)}</span></article>
      <article class="stat-card"><small>Lengua</small><strong>${escapeHtml(lang.label)}</strong><span>${escapeHtml(lang.message)}</span></article>
      <article class="stat-card"><small>Tu recorrido</small><strong>Seguimos aprendiendo</strong><span>La app mira sobre todo cómo venís resolviendo ahora.</span></article>`;

    $('#progress-detail').innerHTML = ['matematica', 'lengua'].map(area => {
      const items = skills
        .filter(skill => skill.area === area)
        .map(skill => ({ skill, summary: aggregateSkill(ids, skill.id) }))
        .filter(row => row.summary.attempts > 0)
        .sort((a, b) => pedagogyPriority(a.summary.pedagogy) - pedagogyPriority(b.summary.pedagogy));
      const rows = items.length ? items.map(({skill, summary}) => `
        <div class="progress-row qualitative-progress-row"><strong>${escapeHtml(skill.nombre)}</strong><small>${escapeHtml(analysisFeedback(summary.pedagogy))}</small><span class="level ${analysisLevelClass(summary.pedagogy)}">${escapeHtml(learnerStatusShort(summary.pedagogy))}</span></div>`).join('') : '<p>Todavía no trabajamos suficiente estos contenidos. El diagnóstico va a abrir el recorrido.</p>';
      return `<section class="progress-group"><h3>${area === 'matematica' ? 'Matemática' : 'Lengua'}</h3>${rows}</section>`;
    }).join('');
  }

  function renderVideos() {
    const container = $('#video-library');
    if (activeMode === 'together') {
      const rows = skills.filter(skill => validSkillVideos(skill).length).map(skill => ({ videoId: validSkillVideos(skill)[0].id, title: validSkillVideos(skill)[0].titulo, skill, progress: null }));
      container.innerHTML = `<section class="video-profile"><p class="video-profile-intro">En modo juntas mostramos la biblioteca compartida sin datos individuales de progreso.</p><div class="video-grid">${rows.map(row => videoCardHtml(row, 'together')).join('')}</div></section>`;
      return;
    }

    const id = primaryProfileId();
    const rows = skills.filter(skill => validSkillVideos(skill).length)
      .map(skill => ({ videoId: validSkillVideos(skill)[0].id, title: validSkillVideos(skill)[0].titulo, skill,
        recommendedForProfile: validSkillVideos(skill).some(video => video.perfiles?.includes(id)),
        progress: state.profiles[id]?.progress?.[skill.id] }));
    rows.sort((a, b) => {
      const aa = skillAnalysis(id, a.skill.id);
      const bb = skillAnalysis(id, b.skill.id);
      return pedagogyPriority(aa) - pedagogyPriority(bb) || (Number(b.recommendedForProfile) - Number(a.recommendedForProfile));
    });
    container.innerHTML = `<section class="video-profile" data-profile="${id}">
      <p class="video-profile-intro">Primero aparecen los temas que más conviene trabajar ahora. Todos los videos del banco están disponibles.</p>
      <div class="video-grid">${rows.map(row => videoCardHtml(row, id)).join('')}</div>
    </section>`;
  }

  function videoCardHtml({skill, videoId, title, progress}, profileId) {
    const analysis = profileId === 'together' ? null : skillAnalysis(profileId, skill.id);
    const status = profileId === 'together' ? 'Recurso compartido' : learnerStatusShort(analysis);
    const videos = validSkillVideos(skill).slice(0, 3);
    const principal = videos[0];
    const extraButtons = videos.slice(1).map(video => `
      <button type="button" class="video-alternative-btn" data-play-video="${video.id}">
        <strong>${escapeHtml(video.titulo)}</strong><small>${escapeHtml(video.canal || 'Video complementario')}</small>
      </button>`).join('');
    const viewed = profileId !== 'together' && (state.profiles[profileId]?.videoLearning?.viewed || []).includes(`${skill.id}:${videoId}`);
    return `<article class="video-card" data-video-id="${videoId}" data-video-skill="${escapeHtml(skill.id)}" data-profile="${profileId}">
      <div class="video-card-top"><span class="level ${profileId === 'together' ? 'unseen' : analysisLevelClass(analysis)}">${escapeHtml(status)}</span><span class="video-subject">${skill.area === 'lengua' ? 'Lengua' : 'Matemática'}</span></div>
      <h4>${escapeHtml(skill.nombre)}</h4>
      <p class="video-main-title" data-current-video-name><strong>${escapeHtml(title)}</strong>${viewed ? ' · Ya visto' : ''}</p>
      <p class="video-learning-goal">${escapeHtml(principal?.objetivo || 'Mirá la explicación y después poné en práctica lo aprendido.')}</p>
      <div class="video-stage"><button class="video-play" type="button" data-play-video="${videoId}" aria-label="Ver video de ${escapeHtml(skill.nombre)} acá">▷ <span>Ver video acá</span></button></div>
      <p class="video-external"><a data-video-open href="https://www.youtube.com/watch?v=${videoId}" target="_blank" rel="noopener noreferrer">↗ Abrir en YouTube si no se reproduce</a></p>
      ${extraButtons ? `<details class="video-alternatives"><summary>Otras explicaciones (${videos.length-1})</summary><div class="video-alternative-list">${extraButtons}</div></details>` : ''}
      <div class="video-actions"><button class="secondary-button" type="button" data-video-practice="${escapeHtml(skill.id)}">Practicar este tema · 2 ejercicios</button></div>
    </article>`;
  }

  function handleVideoAction(event) {
    const play = event.target.closest('[data-play-video]');
    const practice = event.target.closest('[data-video-practice]');
    if (play) {
      const card = play.closest('.video-card');
      const id = play.dataset.playVideo;
      if (!videoForProfile(card.dataset.videoSkill, card.dataset.profile, id)) return;
      // Un solo reproductor activo; iframe solo tras una acción explícita.
      $('#video-library').querySelectorAll('iframe').forEach(frame => frame.remove());
      $('#video-library').querySelectorAll('.video-play').forEach(button => { button.hidden = false; });
      const selectedVideo = videoForProfile(card.dataset.videoSkill, card.dataset.profile, id);
      const activeMainButton = card.querySelector('.video-play');
      if (activeMainButton) activeMainButton.hidden = true;
      const videoName = card.querySelector('[data-current-video-name]');
      if (videoName) videoName.textContent = selectedVideo.titulo;
      const openLink = card.querySelector('[data-video-open]');
      if (openLink) openLink.href = 'https://www.youtube.com/watch?v=' + id;
      const frame = document.createElement('iframe');
      frame.src = `https://www.youtube-nocookie.com/embed/${id}?rel=0`;
      frame.title = `Video: ${card.querySelector('h4').textContent}`;
      frame.loading = 'lazy';
      frame.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share';
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.allowFullscreen = true;
      card.querySelector('.video-stage').append(frame);
      if (card.dataset.profile === 'together') activeProfileIds().forEach(profileId => recordVideoEvent(profileId, card.dataset.videoSkill, id, 'view'));
      else recordVideoEvent(card.dataset.profile, card.dataset.videoSkill, id, 'view');
    }
    if (practice) {
      const card = practice.closest('.video-card');
      const skillId = practice.dataset.videoPractice;
      if (!videoForProfile(skillId, card.dataset.profile)) return;
      if (card.dataset.profile !== 'together') recordVideoEvent(card.dataset.profile, skillId, null, 'practice');
      startSession({ type: 'practica', area: skillsById.get(skillId).area, skillId, origin: 'video' });
    }
  }

  function recordVideoEvent(profileId, skillId, videoId, type) {
    if (!['p1', 'p2'].includes(profileId) || !skillId) return;
    const profile = state.profiles[profileId];
    profile.videoLearning ||= { viewed: [], practiced: [] };
    if (type === 'view') {
      const key = `${skillId}:${videoId || ''}`;
      if (!profile.videoLearning.viewed.includes(key)) profile.videoLearning.viewed.push(key);
    }
    if (type === 'practice' && !profile.videoLearning.practiced.includes(skillId)) profile.videoLearning.practiced.push(skillId);
    profile.videoLearning.viewed = profile.videoLearning.viewed.slice(-60);
    profile.videoLearning.practiced = profile.videoLearning.practiced.slice(-60);
    saveState();
  }

  function videoForProfile(skillId, profileId, videoId) {
    // Los videos pertenecen al contenido, no al perfil. "perfiles" queda como
    // metadato de recomendación/origen y nunca restringe el acceso.
    void profileId;
    return validSkillVideos(skillsById.get(skillId)).find(video => !videoId || video.id === videoId);
  }

  // Rumbo al Belgrano: evidencia de integración separada de progress y evidence históricos.
  function saveBelgranoEntry(pid,kind,id,value){
    if(activeMode!==pid||!['p1','p2'].includes(pid)||!window.IngresoBelgrano?.byId.has(id))return false;
    const profile=state.profiles[pid];
    if(!profile)return false;
    if(kind==='review'&&window.INGRESO_ACCESS_MODE==='visitor')return false;
    profile.belgranoPath||={answers:{},reviews:{}};
    const path=profile.belgranoPath;
    path.answers||={};path.reviews||={};
    if(kind==='answer'){
      if(path.answers[id]||value?.id!==id)return false;
      path.answers[id]=value;
    }else if(kind==='review'){
      if(!path.answers[id])return false;
      path.reviews[id]=value;
    }else return false;
    saveState();
    return true;
  }
  function renderBelgrano(){
    const host=$('#belgrano-path-content');
    if(!host||!window.IngresoBelgrano)return;
    const pid=activeMode,profile=state.profiles[pid];
    window.IngresoBelgrano.render(host,pid,profile,(kind,id,value)=>saveBelgranoEntry(pid,kind,id,value));
  }
  function renderBelgranoFamily(){
    const host=$('#belgrano-family-report');
    if(!host||!window.IngresoBelgrano)return;
    const pid=activeMode,profile=state.profiles[pid];
    if(window.INGRESO_ACCESS_MODE==='visitor'){host.hidden=true;host.innerHTML='';return;}
    window.IngresoBelgrano.report(host,pid,profile,(kind,id,value)=>saveBelgranoEntry(pid,kind,id,value));
  }

  function renderFamily() {
    refreshGateNames();
    renderBelgranoFamily();
    renderFamilyActivity();
    renderWeekFamily();
    renderFinalFamily();
    renderTutoringPlan();
    renderVisitMetrics();
    if (!supa) {
      $('#sync-status').textContent = 'Modo local';
      $('#sync-help').textContent = 'La app funciona en este dispositivo. Para sincronizar entre celulares y PC hay que completar config.js con un proyecto Supabase.';
      $('#sync-dot').classList.remove('online');
      $('#auth-box').hidden = true;
      $('#sign-out').hidden = true;
      return;
    }
    if (authUser) {
      $('#sync-status').textContent = 'Sincronización activa';
      $('#sync-help').textContent = `Cuenta familiar conectada: ${authUser.email || 'usuario'}. Los cambios se guardan en la nube.`;
      $('#sync-dot').classList.add('online');
      $('#auth-box').hidden = true;
      $('#sign-out').hidden = false;
    } else {
      $('#sync-status').textContent = 'Supabase conectado';
      $('#sync-help').textContent = 'Ingresá con una cuenta familiar para mantener el mismo progreso en todos los dispositivos.';
      $('#sync-dot').classList.remove('online');
      $('#auth-box').hidden = false;
      $('#sign-out').hidden = true;
    }
  }

  async function renderVisitMetrics() {
    const panel = $('#family-visit-metrics');
    if (!panel) return;
    if (!supa || !authUser) { panel.hidden = true; return; }
    panel.hidden = false;
    const request = ++visitMetricsRequest;
    panel.innerHTML = '<p class="eyebrow">Uso de la app</p><h3>Visitas anónimas</h3><p class="family-activity-intro">Cargando el resumen de los últimos 30 días…</p>';
    const since = new Date(Date.now() - 30 * DAY_MS).toISOString();
    const { data, error } = await supa.from('study_visit_events').select('visitor_id,event_type,occurred_at').gte('occurred_at', since);
    if (request !== visitMetricsRequest) return;
    if (error) {
      panel.innerHTML = '<p class="eyebrow">Uso de la app</p><h3>Visitas anónimas</h3><p class="family-activity-intro">Todavía no se pudo cargar este resumen.</p>';
      return;
    }
    const rows = data || [];
    const pageViews = rows.filter(row => row.event_type === 'page_view');
    const visitorEntries = rows.filter(row => row.event_type === 'visitor_entry');
    const uniqueDevices = new Set(pageViews.map(row => row.visitor_id)).size;
    const uniqueGuests = new Set(visitorEntries.map(row => row.visitor_id)).size;
    const latest = [...rows].sort((a, b) => new Date(b.occurred_at) - new Date(a.occurred_at))[0];
    const latestText = latest ? new Date(latest.occurred_at).toLocaleDateString('es-AR', { day: 'numeric', month: 'short' }) : 'sin registros todavía';
    panel.innerHTML = `<p class="eyebrow">Uso de la app</p><h3>Visitas anónimas</h3><p class="family-activity-intro">Últimos 30 días. No identifica personas ni guarda su progreso.</p><div class="visit-metrics"><article><strong>${pageViews.length}</strong><span>aperturas</span></article><article><strong>${uniqueDevices}</strong><span>dispositivos aprox.</span></article><article><strong>${visitorEntries.length}</strong><span>ingresos invitados</span></article><article><strong>${uniqueGuests}</strong><span>invitados aprox.</span></article></div><small class="visit-metrics-note">Última actividad: ${escapeHtml(latestText)}.</small>`;
  }

  function renderFamilyActivity() {
    const panel = $('#family-activity-panel');
    if (!panel) return;
    if (activeMode === 'together') {
      panel.innerHTML = '<p class="eyebrow">Privacidad pedagógica</p><h3>Cada recorrido es personal</h3><p class="family-activity-intro">En modo juntas no mostramos avances individuales ni comparaciones entre perfiles.</p>';
      return;
    }
    const id = primaryProfileId();
    const profile = state.profiles[id];
    const focus = weakestSkillFor([id]);
    const recent = [...(profile.history || [])].sort((a, b) => b.at - a.at)[0];
    panel.innerHTML = `<p class="eyebrow">Tu recorrido</p><h3>${escapeHtml(profile.name)}</h3><p class="family-activity-intro">${recent ? 'Tu actividad quedó guardada. ' : ''}${focus ? `La app va a volver a <strong>${escapeHtml(focus.nombre)}</strong> porque es un buen próximo paso.` : 'Después del diagnóstico aparecerán sugerencias formativas.'}</p>`;
  }

  function pedagogyPriority(analysis) {
    if (!analysis) return 0;
    const base = { sin_evidencia: 0, explorando: 1, en_desarrollo: 2, consistente: 4, consolidado: 5 }[analysis.state] ?? 3;
    const trend = analysis.trend === 'revisar' ? -0.7 : analysis.trend === 'mejorando' ? -0.35 : 0;
    const verification = analysis.needsVerification ? -0.8 : 0;
    const due = analysis.nextReviewAt && Date.now() >= analysis.nextReviewAt ? -0.6 : 0;
    return base + trend + verification + due;
  }

  function weakestSkillFor(ids) {
    return skills.map(skill => ({ skill, summary: aggregateSkill(ids, skill.id) }))
      .filter(row => row.summary.attempts > 0)
      .sort((a, b) => pedagogyPriority(a.summary.pedagogy) - pedagogyPriority(b.summary.pedagogy))[0]?.skill || null;
  }

  function sessionLabel(item) {
    if (item.type === 'diagnostico') return 'diagnóstico';
    if (item.type === 'simulacro') return `simulacro de ${item.school === 'monserrat' ? 'Monserrat' : 'Belgrano'}`;
    return item.area === 'matematica' ? 'práctica de Matemática' : item.area === 'lengua' ? 'práctica de Lengua' : 'práctica adaptativa';
  }

  function renderTutoringPlan() {
    const panel = $('#family-tutoring-panel');
    if (!panel) return;
    if (activeMode === 'together') {
      panel.innerHTML = '<div class="tutoring-heading"><div><p class="eyebrow">Acompañamiento</p><h3>Sin comparaciones</h3><p>Las recomendaciones detalladas se conservan por perfil y no se muestran durante el estudio compartido.</p></div></div>';
      return;
    }
    const id = primaryProfileId();
    const profile = state.profiles[id];
    panel.innerHTML = `<div class="tutoring-heading"><div><p class="eyebrow">Acompañamiento</p><h3>Temas para seguir trabajando</h3><p>Estas sugerencias son formativas. No son una nota ni un ranking.</p></div></div><div class="tutoring-list">${tutoringProfileHtml(profile, id)}</div>`;
  }

  function tutoringProfileHtml(profile, id) {
    const topics = skills
      .map(skill => ({ skill, progress: profile.progress?.[skill.id], analysis: skillAnalysis(id, skill.id) }))
      .filter(row => row.progress?.attempts > 0)
      .sort((a, b) => pedagogyPriority(a.analysis) - pedagogyPriority(b.analysis))
      .slice(0, 3);
    const body = topics.length
      ? `<ol>${topics.map(row => `<li><strong>${escapeHtml(row.skill.nombre)}</strong><small>${escapeHtml(analysisFeedback(row.analysis))}</small>${tutoringVideoHtml(row, id)}</li>`).join('')}</ol>`
      : '<p class="tutoring-empty">Todavía no hay evidencia suficiente. Después del diagnóstico aparecerán los temas a revisar.</p>';
    return `<article class="tutoring-profile" data-profile="${id}"><h4>${escapeHtml(profile.name)}</h4>${body}</article>`;
  }

  function tutoringVideoHtml({skill, analysis}, id) {
    if (analysis?.state === 'consistente' || analysis?.state === 'consolidado') return '';
    const video = videoForProfile(skill.id, id);
    if (!video) return '';
    const note = analysis?.state === 'explorando' ? 'Puede ayudarte a conocer otra forma de resolverlo.' : 'Puede ayudarte a reforzar este tema.';
    return `<button class="tutoring-video" type="button" data-nav="videos">Ver video en la app →</button><small class="tutoring-video-note">${note}</small>`;
  }

  function saveProfileNames() {
    state.profiles.p1.name = $('#profile-name-p1').value.trim() || 'Perfil 1';
    state.profiles.p2.name = $('#profile-name-p2').value.trim() || 'Perfil 2';
    saveState();
    refreshGateNames();
    updateActiveProfilePill();
    renderDashboard();
    toast('Nombres guardados.');
  }

  function hasCompletedDiagnostic(id) {
    return (state.profiles[id]?.history || []).some(item => item.type === 'diagnostico');
  }

  // Desafíos de fracciones · módulo separado de los entrenamientos adaptativos.
  // El historial se conserva por perfil y no exige migraciones de Supabase.
  // Estado visual de cada tarjeta: solo avance en circuitos, nunca porcentajes
  // de dominio, calificaciones o comparaciones entre estudiantes.
  const CHALLENGE_VISUAL_LABELS={
    completed:'Completado',
    active:'En curso',
    new:'Nuevos desafíos',
    pending:'Por hacer',
    reinforce:'Para reforzar',
    verification:'Comprobación pendiente',
    waiting:'Comprobación programada',
    locked:'Elegí un perfil'
  };
  function challengeVisualProgress(profile,rounds,completed,idPrefix,refuerzo=false){
    if(!profile)return {state:'locked',next:null,done:0,total:rounds.length};
    const done=rounds.filter(round=>completed.has(round)).length;
    const next=rounds.find(round=>!completed.has(round))||null;
    if(!next)return {state:'completed',next:null,done,total:rounds.length};
    const partial=(profile.evidence||[]).some(
      item=>String(item.exerciseId||'').startsWith(idPrefix+next+'-')
    );
    return {
      state:partial?'active':done>0?(refuerzo?'reinforce':'new'):'pending',
      next,done,total:rounds.length
    };
  }
  function challengeVisualCopy(progress,unit){
    const kind=unit==='Tanda'?'tandas':'circuitos';
    if(progress.state==='locked')return 'Elegí un perfil individual para ver sus desafíos.';
    if(progress.state==='completed')return '¡Listo! '+progress.total+' de '+progress.total+' '+kind+' completados.';
    if(progress.state==='active')return 'En curso: '+unit+' '+progress.next+' · '+progress.done+' de '+progress.total+' '+kind+' completados.';
    if(progress.state==='new')return '¡Hay nuevos desafíos! '+unit+' '+progress.next+' disponible · '+progress.done+' de '+progress.total+' '+kind+' completados.';
    if(progress.state==='reinforce')return 'Para reforzar: ejercicios nuevos · '+unit+' '+progress.next+' · '+progress.done+' de '+progress.total+' '+kind+' ya trabajados.';
    return 'Por hacer: '+unit+' '+progress.next+' · 7 ejercicios.';
  }
  function updateChallengeCard(label,progress){
    const card=label.closest?.('.challenge-hub-card');
    if(!card)return;
    card.dataset.challengeState=progress.state;
    const badge=card.querySelector('.challenge-status-label');
    if(badge)badge.textContent=CHALLENGE_VISUAL_LABELS[progress.state];
  }
  function updateChallengeButton(button,progress,unit){
    if(!button)return;
    button.disabled=['completed','locked','waiting'].includes(progress.state);
    button.textContent=progress.state==='completed'?'Todo completado'
      :progress.state==='locked'?'Elegí un perfil'
      :progress.state==='active'?'Continuar '+unit.toLowerCase()+' '+progress.next
      :progress.state==='new'?'Hacer nuevos desafíos · '+progress.next
      :progress.state==='reinforce'?'Practicar refuerzo · '+progress.next
      :progress.state==='verification'?'Hacer comprobación'
      :progress.state==='waiting'?'Todavía no disponible'
      :'Empezar '+unit.toLowerCase()+' '+progress.next;
    button.title=progress.state==='completed'?'Todos los circuitos disponibles están terminados.'
      :progress.state==='locked'?'Ingresá a un perfil individual.'
      :'';
  }
  function renderChallengeOverview(){
    const summary=$('#challenge-overview');
    if(!summary)return;
    if(!activeMode||activeMode==='together'){
      summary.textContent='Entrá a un perfil individual para distinguir lo terminado de lo pendiente.';
      return;
    }
    const cards=$$('.challenge-hub-card[data-challenge-state]');
    const counts={completed:0,active:0,new:0,pending:0,reinforce:0,verification:0,waiting:0};
    cards.forEach(card=>{
      if(card.dataset.optionalReview==='true')return;
      const state=card.dataset.challengeState;
      if(Object.prototype.hasOwnProperty.call(counts,state))counts[state]++;
    });
    const remaining=counts.active+counts.new+counts.pending+counts.reinforce+counts.verification;
    summary.textContent=remaining===0
      ? '¡Todos los bloques disponibles están completados!'
      :remaining+' bloques con ejercicios por hacer · '+counts.completed+' completados'+
        (counts.new?' · '+counts.new+' con desafíos nuevos':'')+
        (counts.reinforce?' · '+counts.reinforce+' para reforzar':'')+
        (counts.verification?' · '+counts.verification+' comprobaciones pendientes':'')+'.';
  }
  function refreshChallengeIndicators(){
    renderFractionEntry();
    renderModelEntries();
    renderOrthographyEntries();
    renderCheckEntries();
    renderWeekPlan();
    renderChallengeOverview();
  }

  const FRACTION_ROUNDS = ['A','B','C','D','E','F','G','H'];
  function fractionCompletedRounds(profile) {
    return new Set((profile?.history || [])
      .filter(row => row.type === 'desafios_fracciones' && FRACTION_ROUNDS.includes(row.roundId))
      .map(row => row.roundId));
  }

  function renderFractionEntry() {
    if (!activeMode) return;
    const both = activeMode === 'together';
    const profile = both ? null : state.profiles[primaryProfileId()];
    const completed = fractionCompletedRounds(profile);
    const progress=challengeVisualProgress(profile,FRACTION_ROUNDS,completed,'FR26-');
    $$('[data-fraction-status]').forEach(el=>{
      el.textContent=challengeVisualCopy(progress,'Tanda');
      updateChallengeCard(el,progress);
    });
    $$('[data-start-fractions]').forEach(button=>updateChallengeButton(button,progress,'Tanda'));
  }

  function startFractionChallenges() {
    if (!activeMode || activeMode === 'together') {
      toast('Estos desafíos son individuales. Elegí uno de los perfiles para comenzar.');
      return;
    }
    if (session) return toast('Primero terminá el entrenamiento abierto.');
    const engine = window.IngresoFractionChallenges;
    if (!engine) return toast('No se cargó la práctica especial. Recargá la página.');
    const pid = primaryProfileId(), profile = state.profiles[pid];
    const completed = fractionCompletedRounds(profile);
    const round = FRACTION_ROUNDS.find(item => !completed.has(item)) || null;
    if (!round) return toast('Ya completaste las ocho tandas de desafíos disponibles.');
    const prefix = 'FR26-' + round + '-';
    const priorById = new Map();
    for (const event of profile.evidence || []) {
      if (!String(event.exerciseId || '').startsWith(prefix)) continue;
      priorById.set(event.exerciseId, {
        id: event.exerciseId,
        round,
        status: !event.correct ? 'revisar' : event.hintUsed ? 'ayuda' : 'autonoma'
      });
    }
    engine.open({
      round,
      prior: [...priorById.values()],
      onResult: result => {
        if (activeMode !== pid) return;
        recordFractionAttempt(pid, result);
      },
      onComplete: ({round: finished, results}) => {
        const currentProfile = state.profiles[pid];
        if (activeMode !== pid || finished !== round || !currentProfile || fractionCompletedRounds(currentProfile).has(round)) return;
        if (results.length !== 7) return;
        const recorded = new Set((currentProfile.evidence || []).map(row => row.exerciseId));
        if (results.some(row => !recorded.has(row.id))) return;
        const autonomous = results.filter(row => row.status === 'autonoma').length;
        const withHelp = results.filter(row => row.status === 'ayuda').length;
        currentProfile.sessions = (currentProfile.sessions || 0) + 1;
        currentProfile.history = [...(currentProfile.history || []), {
          at: Date.now(), type: 'desafios_fracciones', area: 'matematica', school: null,
          roundId: round, score: autonomous + withHelp, total: 7,
          autonomous, withHelp, toReview: results.filter(row => row.status === 'revisar').length,
          durationSeconds: Math.max(1, Math.round(results.reduce((n,row) => n + (row.durationMs || 0), 0) / 1000))
        }];
        saveState();
        renderAll();
      }
    }).catch(error => { console.error(error); toast('No se pudieron abrir los desafíos.'); });
  }

  function recordFractionAttempt(pid, result) {
    const engine = window.IngresoPedagogy;
    const profile = state.profiles[pid];
    if (!engine || !profile || !/^FR26-[A-H]-0[1-7]$/.test(result.id)) return;
    if ((profile.evidence || []).some(row => row.exerciseId === result.id)) return;
    if (!['autonoma', 'ayuda', 'revisar'].includes(result.status)) return;
    if (!['MAT-FR-CON','MAT-FR-PROB','MAT-FR-OPS'].includes(result.skill)) return;
    const exercise = {
      id: result.id, area: 'matematica', habilidad: result.skill,
      dificultad: Math.max(1, Math.min(4, Number(result.difficulty) || 2)),
      colegios: ['comun']
    };
    const now = Date.now();
    const analysis = skillAnalysis(pid, exercise.habilidad);
    const purpose = engine.derivePurpose(analysis, {
      sessionType: 'practica', difficulty: exercise.dificultad, now
    });
    const event = engine.createEvidence({
      profileId: pid, exercise, correct: result.status !== 'revisar',
      hintUsed: result.status !== 'autonoma',
      sessionType: 'practica', origin: 'desafios_fracciones', purpose,
      durationMs: Math.max(0, Number(result.durationMs) || 0),
      evaluationWeight: result.status === 'ayuda' ? 0.75 : 1,
      school: null, at: now
    });
    engine.applyAttempt(profile, exercise, event, { maxDifficulty: skillMaxDifficulty(exercise.habilidad) });
    markExerciseUsedToday(pid, exercise.id);
    saveState();
    refreshChallengeIndicators();
  }


  // Bloques del examen de Matemática: mismo motor interactivo, evidencias independientes.
  const MODEL_BLOCKS = {
    R: {label:'Representaciones de fracciones',skill:'MAT-FR-CON',school:'belgrano'},
    P: {label:'Perímetros de figuras compuestas',skill:'MAT-PER',school:'belgrano'},
    C: {label:'Circunferencia y sus elementos',skill:'MAT-CIRC',school:'monserrat'},
    F: {label:'Comparación y orden de fracciones',skill:'MAT-FR-ORD',school:null},
    D: {label:'Operaciones con decimales',skill:'MAT-DEC-OPS',school:null},
    E: {label:'Conversión entre fracción y decimal',skill:'MAT-FR-DEC',school:null},
    S: {label:'Medidas y divisibilidad',skill:null,school:'monserrat'},
    X: {label:'Conversión y capacidad · Refuerzo específico',skill:null,school:'monserrat',profile:'p1'},
    Y: {label:'Divisiones y medidas · Refuerzo específico',skill:null,school:'monserrat',profile:'p2'},
    G: {label:'Polígonos',skill:null,school:'monserrat'},
    H: {label:'Horas y temperatura',skill:null,school:'monserrat'}
  };
  const MODEL_ROUNDS=['A','B','C','D','E'];
  function modelRounds(block){
    if(['X','Y','G','H'].includes(block))return MODEL_ROUNDS.slice(0,1);
    if(['C','F','D'].includes(block))return MODEL_ROUNDS.slice(0,4);
    if(block==='E')return MODEL_ROUNDS;
    return MODEL_ROUNDS.slice(0,2);
  }
  // Los 7 ejercicios guardados acreditan que se trabajó el circuito, aunque
  // el evento de cierre formal haya fallado (dos casos en el perfil V).
  // No se fabrica ni se reescribe una sesión histórica.
  function completedByEvidence(profile,prefix,round){
    if(!profile)return false;
    const ids=new Set((profile.evidence||[]).map(item=>String(item.exerciseId||'')));
    return Array.from({length:7},(_,i)=>prefix+round+'-'+String(i+1).padStart(2,'0'))
      .every(id=>ids.has(id));
  }
  function completedModelRounds(profile,block){
    const rounds=modelRounds(block);
    const completed=new Set((profile?.history||[])
      .filter(item=>item.type==='desafios_modelo'&&item.blockId===block&&rounds.includes(item.roundId))
      .map(item=>item.roundId));
    for(const round of rounds)if(completedByEvidence(profile,'MB26-'+block+'-',round))completed.add(round);
    return completed;
  }
  function nextModelRound(profile,block){
    const completed=completedModelRounds(profile,block);
    return modelRounds(block).find(round=>!completed.has(round))||null;
  }
  function renderModelEntries(){
    if(!activeMode)return;
    const individual=activeMode!=='together';
    const profile=individual?state.profiles[primaryProfileId()]:null;
    const byBlock=new Map();
    $$('[data-model-status]').forEach(element=>{
      const block=element.dataset.modelStatus;
      if(!MODEL_BLOCKS[block])return;
      const rounds=modelRounds(block);
      const completed=individual?completedModelRounds(profile,block):new Set();
      const progress=challengeVisualProgress(profile,rounds,completed,'MB26-'+block+'-', ['D','E'].includes(block));
      byBlock.set(block,progress);
      element.textContent=challengeVisualCopy(progress,'Circuito');
      updateChallengeCard(element,progress);
    });
    $$('[data-start-model]').forEach(button=>{
      const progress=byBlock.get(button.dataset.startModel);
      if(progress)updateChallengeButton(button,progress,'Circuito');
      else button.disabled=true;
    });
  }
  function startModelChallenges(block,forcedRound=null){
    if(!MODEL_BLOCKS[block])return;
    if(!activeMode||activeMode==='together')return toast('Elegí uno de los perfiles individuales para este circuito.');
    if(MODEL_BLOCKS[block].profile&&activeMode!==MODEL_BLOCKS[block].profile)
      return toast('Este refuerzo corresponde al otro perfil.');
    if(session)return toast('Terminá primero el entrenamiento abierto.');
    const engine=window.IngresoFractionChallenges;
    if(!engine)return toast('No se pudo cargar el motor interactivo. Recargá la aplicación.');
    const pid=primaryProfileId(),profile=state.profiles[pid],round=forcedRound||nextModelRound(profile,block);
    if(forcedRound&&(!modelRounds(block).includes(forcedRound)||completedModelRounds(profile,block).has(forcedRound)))return toast('Ese circuito ya está completado o no está disponible.');
    if(!round)return toast('Ya completaste los circuitos de este bloque.');
    const prefix='MB26-'+block+'-'+round+'-';
    const previous=new Map();
    for(const event of profile.evidence||[]){
      if(!String(event.exerciseId||'').startsWith(prefix))continue;
      previous.set(event.exerciseId,{
        id:event.exerciseId,round,
        status:!event.correct?'revisar':event.hintUsed?'ayuda':'autonoma'
      });
    }
    engine.open({
      block,round,prior:[...previous.values()],
      onResult:result=>{
        if(activeMode!==pid||result.block!==block)return;
        recordModelAttempt(pid,result);
      },
      onComplete:({block:doneBlock,round:doneRound,results})=>{
        const current=state.profiles[pid];
        if(activeMode!==pid||!current||doneBlock!==block||doneRound!==round)return;
        if((current.history||[]).some(row=>row.type==='desafios_modelo'&&row.blockId===block&&row.roundId===round)||results.length!==7)return;
        const savedIds=new Set((current.evidence||[]).map(item=>item.exerciseId));
        if(results.some(item=>!savedIds.has(item.id)))return;
        const autonomous=results.filter(item=>item.status==='autonoma').length;
        const helped=results.filter(item=>item.status==='ayuda').length;
        current.sessions=(current.sessions||0)+1;
        current.history=[...(current.history||[]),{
          at:Date.now(),type:'desafios_modelo',area:'matematica',school:MODEL_BLOCKS[block].school,
          blockId:block,roundId:round,score:autonomous+helped,total:7,
          autonomous,withHelp:helped,toReview:results.filter(item=>item.status==='revisar').length,
          durationSeconds:Math.max(1,Math.round(results.reduce((sum,item)=>sum+(item.durationMs||0),0)/1000))
        }];
        saveState();
        renderAll();
      }
    }).catch(error=>{console.error('[Ingreso bloques]',error);toast('No se pudieron abrir estos desafíos.');});
  }
  function recordModelAttempt(pid,result){
    if(!/^MB26-[RPCFDESXYGH]-[ABCDE]-0[1-7]$/.test(result.id)||!MODEL_BLOCKS[result.block])return;
    if(MODEL_BLOCKS[result.block].profile&&pid!==MODEL_BLOCKS[result.block].profile)return;
    if(!modelRounds(result.block).includes(result.round))return;
    if(!['autonoma','ayuda','revisar'].includes(result.status))return;
    const multipleSkills={
      S:['MAT-MED-CAP','MAT-MED-MASA','MAT-MED-TIEMPO','MAT-MCM','MAT-MULT','MAT-ANG-CS','MAT-PRIM','MAT-COMB'],
      X:['MAT-FR-DEC','MAT-MED-CAP','MAT-DEC-OPS'],
      Y:['MAT-DEC-OPS','MAT-FR-DEC','MAT-MED-MASA'],
      G:['MAT-POL','MAT-PER'],
      H:['MAT-MED-TIEMPO','MAT-NAT-OPS']
    };
    if(multipleSkills[result.block]
       ? !multipleSkills[result.block].includes(result.skill)
       : result.skill!==MODEL_BLOCKS[result.block].skill)return;
    const profile=state.profiles[pid],engine=window.IngresoPedagogy;
    if(!profile||!engine||(profile.evidence||[]).some(item=>item.exerciseId===result.id))return;
    const exercise={
      id:result.id,area:'matematica',habilidad:result.skill,
      dificultad:Math.min(4,Math.max(1,Number(result.difficulty)||2)),
      colegios:MODEL_BLOCKS[result.block].school?[MODEL_BLOCKS[result.block].school]:['comun']
    };
    const now=Date.now(),before=skillAnalysis(pid,exercise.habilidad);
    const purpose=engine.derivePurpose(before,{
      sessionType:'practica',difficulty:exercise.dificultad,now
    });
    const event=engine.createEvidence({
      profileId:pid,exercise,correct:result.status!=='revisar',
      hintUsed:result.status!=='autonoma',sessionType:'practica',
      origin:'desafios_modelo_'+({R:'representaciones',P:'perimetros',C:'circunferencia',F:'comparacion',D:'decimales',E:'conversion',S:'medidas',X:'refuerzo_conversion_p1',Y:'refuerzo_division_p2',G:'repaso_poligonos',H:'repaso_horas_temperatura'}[result.block]),
      purpose,durationMs:Math.max(0,Number(result.durationMs)||0),
      evaluationWeight:result.status==='ayuda'?0.75:1,school:MODEL_BLOCKS[result.block].school,at:now
    });
    engine.applyAttempt(profile,exercise,event,{maxDifficulty:skillMaxDifficulty(exercise.habilidad)});
    markExerciseUsedToday(pid,exercise.id);
    saveState();
    refreshChallengeIndicators();
  }


  // Ortografía Monserrat: cinco estructuras de resolución con repetición A/B.
  // Toda la práctica reutiliza el motor de fracciones, su devolución y guardado.
  const ORTHOGRAPHY_BLOCKS={
    D:'Diptongo e hiato',J:'Uso de G y J: detectar y escribir',
    B:'Uso de B, V, C, S y Z',A:'Acentuación general',
    T:'Tilde diacrítica en monosílabos',P:'Puntuación y concordancia',
    U:'Oraciones, conectores y revisión de textos',
    K:'Repaso G y J',L:'Repaso B y V',M:'Repaso C, S y Z',N:'Repaso de acentuación'
  };
  const ORTHOGRAPHY_ROUNDS=['A','B','C','D','E','F'];
  function orthographyRounds(block){
    if(['K','L','M','N'].includes(block))return ORTHOGRAPHY_ROUNDS.slice(0,1);
    if(['J','T'].includes(block))return ORTHOGRAPHY_ROUNDS;
    if(block==='A')return ORTHOGRAPHY_ROUNDS.slice(0,5);
    if(block==='P')return ORTHOGRAPHY_ROUNDS.slice(0,3);
    return ORTHOGRAPHY_ROUNDS.slice(0,2);
  }
  const ORTHOGRAPHY_SKILLS=new Set(['LEN-DIP-HIA','LEN-GJ','LEN-BV','LEN-CSZ','LEN-ACENT','LEN-DIAC','LEN-PUNT','LEN-SUJ-PRED','LEN-CON','LEN-UNI-BI','LEN-REV','LEN-PROD']);
  function completedOrthographyRounds(profile,block){
    const rounds=orthographyRounds(block);
    const completed=new Set((profile?.history||[])
      .filter(event=>event.type==='desafios_ortografia' &&
        event.orthographyBlockId===block && rounds.includes(event.roundId))
      .map(event=>event.roundId));
    for(const round of rounds)if(completedByEvidence(profile,'MO26-'+block+'-',round))completed.add(round);
    return completed;
  }
  function nextOrthographyRound(profile,block){
    const completed=completedOrthographyRounds(profile,block);
    return orthographyRounds(block).find(round=>!completed.has(round))||null;
  }
  function renderOrthographyEntries(){
    if(!activeMode)return;
    const individual=activeMode!=='together';
    const profile=individual?state.profiles[primaryProfileId()]:null;
    const byBlock=new Map();
    $$('[data-ortho-status]').forEach(label=>{
      const block=label.dataset.orthoStatus;
      if(!ORTHOGRAPHY_BLOCKS[block])return;
      const rounds=orthographyRounds(block);
      const completed=individual?completedOrthographyRounds(profile,block):new Set();
      const progress=challengeVisualProgress(profile,rounds,completed,'MO26-'+block+'-', ['J','A','T'].includes(block));
      byBlock.set(block,progress);
      label.textContent=challengeVisualCopy(progress,'Circuito');
      updateChallengeCard(label,progress);
    });
    $$('[data-start-ortho]').forEach(button=>{
      const progress=byBlock.get(button.dataset.startOrtho);
      if(progress)updateChallengeButton(button,progress,'Circuito');
      else button.disabled=true;
    });
  }
  function startOrthographyChallenges(block,forcedRound=null){
    if(!ORTHOGRAPHY_BLOCKS[block])return;
    if(!activeMode||activeMode==='together')return toast('Elegí un perfil individual para estos desafíos.');
    if(session)return toast('Primero terminá el entrenamiento abierto.');
    const engine=window.IngresoFractionChallenges;
    if(!engine)return toast('No se pudo cargar el motor interactivo. Recargá la aplicación.');
    const pid=primaryProfileId(),profile=state.profiles[pid],round=forcedRound||nextOrthographyRound(profile,block);
    if(forcedRound&&(!orthographyRounds(block).includes(forcedRound)||completedOrthographyRounds(profile,block).has(forcedRound)))return toast('Ese circuito ya está completado o no está disponible.');
    if(!round)return toast('Ya completaste los circuitos de este bloque.');
    const prefix='MO26-'+block+'-'+round+'-';
    const priorById=new Map();
    for(const row of profile.evidence||[]){
      if(!String(row.exerciseId||'').startsWith(prefix))continue;
      priorById.set(row.exerciseId,{
        id:row.exerciseId,round,
        status:!row.correct?'revisar':row.hintUsed?'ayuda':'autonoma'
      });
    }
    engine.open({
      orthographyBlock:block,round,prior:[...priorById.values()],
      onResult:result=>{
        if(activeMode!==pid||result.orthographyBlock!==block)return;
        recordOrthographyAttempt(pid,result);
      },
      onComplete:({orthographyBlock:finishedBlock,round:finishedRound,results})=>{
        const current=state.profiles[pid];
        if(!current||activeMode!==pid||finishedBlock!==block||finishedRound!==round)return;
        if((current.history||[]).some(row=>row.type==='desafios_ortografia'&&row.orthographyBlockId===block&&row.roundId===round)||results.length!==7)return;
        const recorded=new Set((current.evidence||[]).map(row=>row.exerciseId));
        if(results.some(row=>!recorded.has(row.id)))return;
        const autonomous=results.filter(row=>row.status==='autonoma').length;
        const withHelp=results.filter(row=>row.status==='ayuda').length;
        current.sessions=(current.sessions||0)+1;
        current.history=[...(current.history||[]),{
          at:Date.now(),type:'desafios_ortografia',area:'lengua',school:'monserrat',
          orthographyBlockId:block,roundId:round,
          score:autonomous+withHelp,total:7,autonomous,withHelp,
          toReview:results.filter(row=>row.status==='revisar').length,
          durationSeconds:Math.max(1,Math.round(results.reduce((sum,row)=>sum+(row.durationMs||0),0)/1000))
        }];
        saveState();
        renderAll();
      }
    }).catch(error=>{console.error('[Desafíos ortografía]',error);toast('No se pudieron abrir los desafíos de ortografía.');});
  }
  function recordOrthographyAttempt(pid,result){
    const match=/^MO26-([DJBATPUKLMN])-([ABCDEF])-0[1-7]$/.exec(result.id||'');
    if(match&&!orthographyRounds(match[1]).includes(match[2]))return;
    if(!match||match[1]!==result.orthographyBlock||!ORTHOGRAPHY_SKILLS.has(result.skill))return;
    if(!['autonoma','ayuda','revisar'].includes(result.status))return;
    const profile=state.profiles[pid],engine=window.IngresoPedagogy;
    if(!profile||!engine||(profile.evidence||[]).some(event=>event.exerciseId===result.id))return;
    const exercise={
      id:result.id,area:'lengua',habilidad:result.skill,
      dificultad:Math.min(4,Math.max(1,Number(result.difficulty)||2)),
      colegios:['monserrat']
    };
    const now=Date.now();
    const analysis=skillAnalysis(pid,exercise.habilidad);
    const purpose=engine.derivePurpose(analysis,{sessionType:'practica',difficulty:exercise.dificultad,now});
    const event=engine.createEvidence({
      profileId:pid,exercise,correct:result.status!=='revisar',
      hintUsed:result.status!=='autonoma',sessionType:'practica',
      origin:'desafios_ortografia_'+result.orthographyBlock,
      purpose,durationMs:Math.max(0,Number(result.durationMs)||0),
      evaluationWeight:result.status==='ayuda'?0.75:1,school:'monserrat',at:now
    });
    engine.applyAttempt(profile,exercise,event,{maxDifficulty:skillMaxDifficulty(exercise.habilidad)});
    markExerciseUsedToday(pid,exercise.id);
    saveState();
    refreshChallengeIndicators();
  }


  // Comprobaciones: ejercicio autónomo inicial, transferencia inmediata tras
  // los circuitos relevantes y retención desde el cuarto día de la práctica.
  const CHECK_PHASES=['transferencia','retencion'];
  const CHECK_AREAS=['M','L'];
  const CHECK_WAIT_MS=4*DAY_MS;
  const CHECK_PREREQUISITES={
    M:[['model','E','E'],['model','D','D']],
    L:[['ortho','J','F'],['ortho','A','E'],['ortho','T','F'],['ortho','P','C'],['ortho','U','B']]
  };
  const CHECK_SKILLS=new Set([
    'MAT-FR-DEC','MAT-DEC-OPS','MAT-FR-ORD','MAT-CIRC',
    'LEN-GJ','LEN-ACENT','LEN-DIAC','LEN-PUNT',
    'LEN-SUJ-PRED','LEN-CON','LEN-UNI-BI','LEN-REV'
  ]);
  function evidenceTime(value){
    const raw=typeof value==='number'?value:typeof value==='string'
      ?(/^\d+$/.test(value)?Number(value):Date.parse(value)):0;
    return Number.isFinite(raw)&&raw>0?raw:0;
  }
  function checkPrefix(area,phase){
    return 'CK26-'+area+'-'+(phase==='transferencia'?'T':'R')+'-';
  }
  function checkFinished(profile,area,phase){
    if(!profile)return false;
    return (profile.history||[]).some(event=>
      event.type==='desafios_comprobacion'&&event.checkArea===area&&event.phase===phase
    )||Array.from({length:7},(_,i)=>checkPrefix(area,phase)+String(i+1).padStart(2,'0'))
      .every(id=>(profile.evidence||[]).some(row=>row.exerciseId===id));
  }
  function prerequisiteComplete(profile,kind,block,round){
    return kind==='model'
      ?completedModelRounds(profile,block).has(round)
      :completedOrthographyRounds(profile,block).has(round);
  }
  function lastPrerequisiteAt(profile,area){
    if(!profile)return 0;
    const times=[];
    for(const [kind,block,round] of CHECK_PREREQUISITES[area]){
      const historyType=kind==='model'?'desafios_modelo':'desafios_ortografia';
      for(const event of profile.history||[]){
        if(event.type!==historyType||event.roundId!==round)continue;
        if(kind==='model'&&event.blockId!==block)continue;
        if(kind==='ortho'&&event.orthographyBlockId!==block)continue;
        times.push(evidenceTime(event.at));
      }
      const prefix=(kind==='model'?'MB26-':'MO26-')+block+'-'+round+'-';
      for(const event of profile.evidence||[]){
        if(String(event.exerciseId||'').startsWith(prefix))times.push(evidenceTime(event.at));
      }
    }
    return Math.max(0,...times);
  }
  // Las comprobaciones breves se pueden usar como diagnóstico inicial:
  // no exigimos 35/42 ejercicios guiados antes de desbloquearlas.
  // Retención: cuatro días desde la comprobación inicial de transferencia.
  function lastTransferAt(profile,area){
    const records=(profile?.history||[]).filter(event=>
      event.type==='desafios_comprobacion'&&event.checkArea===area&&event.phase==='transferencia'
    ).map(event=>evidenceTime(event.at));
    const evidence=(profile?.evidence||[]).filter(event=>
      String(event.exerciseId||'').startsWith(checkPrefix(area,'transferencia'))
    ).map(event=>evidenceTime(event.at));
    return Math.max(0,...records,...evidence);
  }
  function checkState(profile,area,phase,now=Date.now()){
    if(!profile)return {state:'locked',message:'Elegí un perfil individual.',dueAt:0};
    if(checkFinished(profile,area,phase))
      return {state:'completed',message:'Comprobación finalizada; resultado guardado por separado de la práctica.',dueAt:0};
    const prefix=checkPrefix(area,phase);
    const partial=(profile.evidence||[]).some(event=>String(event.exerciseId||'').startsWith(prefix));
    if(partial)return {state:'active',message:'En curso: seguí con las consignas pendientes.',dueAt:0};
    if(phase==='transferencia')
      return {state:'verification',message:'Disponible: siete situaciones nuevas, sin pistas antes de responder.',dueAt:0};
    if(!checkFinished(profile,area,'transferencia'))
      return {state:'waiting',message:'Primero realizá la comprobación inicial de esta materia.',dueAt:0};
    const first=lastTransferAt(profile,area),dueAt=first?first+CHECK_WAIT_MS:0;
    if(!dueAt||now<dueAt){
      const date=dueAt?new Date(dueAt).toLocaleDateString('es-AR',{day:'2-digit',month:'2-digit',year:'numeric'}):'más adelante';
      return {state:'waiting',message:'Comprobación disponible el '+date+' (cuatro días después del primer chequeo).',dueAt};
    }
    return {state:'verification',message:'Retención pendiente: ya pasaron al menos cuatro días.',dueAt};
  }
  function renderCheckEntries(){
    if(!activeMode)return;
    const profile=activeMode==='together'?null:state.profiles[primaryProfileId()];
    const states=new Map();
    $$('[data-check-status]').forEach(label=>{
      const [area,phase]=String(label.dataset.checkStatus||'').split(':');
      if(!CHECK_AREAS.includes(area)||!CHECK_PHASES.includes(phase))return;
      const progress=checkState(profile,area,phase);
      states.set(area+':'+phase,progress);
      label.textContent=progress.message;
      updateChallengeCard(label,progress);
    });
    $$('[data-start-check]').forEach(button=>{
      const progress=states.get(button.dataset.startCheck);
      if(!progress){button.disabled=true;return;}
      button.disabled=!['verification','active'].includes(progress.state);
      button.textContent=progress.state==='completed'?'Comprobación completada':
        progress.state==='active'?'Continuar comprobación':
        progress.state==='verification'?'Empezar comprobación':'Todavía no disponible';
      button.title=progress.state==='waiting'?progress.message:'';
    });
  }
  function startCheckChallenges(area,phase){
    if(!CHECK_AREAS.includes(area)||!CHECK_PHASES.includes(phase))return;
    if(!activeMode||activeMode==='together')return toast('Estas comprobaciones se realizan de manera individual.');
    if(session)return toast('Primero terminá el entrenamiento abierto.');
    const engine=window.IngresoFractionChallenges;
    if(!engine)return toast('No se pudo cargar el motor de desafíos.');
    const pid=primaryProfileId(),profile=state.profiles[pid],progress=checkState(profile,area,phase);
    if(!['verification','active'].includes(progress.state))
      return toast(progress.message||'Todavía no corresponde esta comprobación.');
    const prefix=checkPrefix(area,phase),priorById=new Map();
    for(const event of profile.evidence||[]){
      if(!String(event.exerciseId||'').startsWith(prefix))continue;
      priorById.set(event.exerciseId,{
        id:event.exerciseId,round:'A',
        status:!event.correct?'revisar':event.hintUsed?'ayuda':'autonoma'
      });
    }
    engine.open({
      checkArea:area,checkPhase:phase,round:'A',prior:[...priorById.values()],
      onResult:result=>{
        if(activeMode!==pid||result.checkArea!==area||result.checkPhase!==phase)return;
        recordCheckAttempt(pid,result);
      },
      onComplete:({checkArea:doneArea,checkPhase:donePhase,results})=>{
        const current=state.profiles[pid];
        if(!current||activeMode!==pid||doneArea!==area||donePhase!==phase||results.length!==7)return;
        // El cierre formal y la evidencia completa son distintos: no se eliminan
        // ni reescriben registros antiguos, y no se duplica un cierre existente.
        if((current.history||[]).some(ev=>ev.type==='desafios_comprobacion'&&ev.checkArea===area&&ev.phase===phase))return;
        const recorded=new Set((current.evidence||[]).map(ev=>ev.exerciseId));
        if(results.some(row=>!recorded.has(row.id)))return;
        const autonomous=results.filter(row=>row.status==='autonoma').length;
        const helped=results.filter(row=>row.status==='ayuda').length;
        current.sessions=(current.sessions||0)+1;
        current.history=[...(current.history||[]),{
          at:Date.now(),type:'desafios_comprobacion',
          phase,checkArea:area,area:area==='M'?'matematica':'lengua',
          roundId:'A',total:7,autonomous,withHelp:helped,
          toReview:7-autonomous-helped,score:autonomous+helped,
          note:'Evidencia de comprobación; no equivale a dominio consolidado.'
        }];
        saveState();renderAll();
      }
    }).catch(error=>{console.error('[Comprobaciones]',error);toast('No se pudo abrir la comprobación.');});
  }
  function recordCheckAttempt(pid,result){
    const match=/^CK26-([ML])-([TR])-0[1-7]$/.exec(result.id||'');
    if(!match||match[1]!==result.checkArea||
      (match[2]==='T'?'transferencia':'retencion')!==result.checkPhase||
      !CHECK_SKILLS.has(result.skill)||!['autonoma','ayuda','revisar'].includes(result.status))return;
    const profile=state.profiles[pid],engine=window.IngresoPedagogy;
    if(!profile||!engine||(profile.evidence||[]).some(ev=>ev.exerciseId===result.id))return;
    const exercise={
      id:result.id,habilidad:result.skill,
      area:match[1]==='M'?'matematica':'lengua',
      dificultad:Math.min(4,Math.max(1,Number(result.difficulty)||4)),
      colegios:['comun']
    };
    const event=engine.createEvidence({
      profileId:pid,exercise,
      correct:result.status!=='revisar',hintUsed:result.status!=='autonoma',
      sessionType:'comprobacion',
      origin:'desafios_comprobacion_'+result.checkPhase,
      purpose:result.checkPhase,
      durationMs:Math.max(0,Number(result.durationMs)||0),
      evaluationWeight:result.status==='autonoma'?1:result.status==='ayuda'?0.65:0.5,
      at:Date.now()
    });
    // Conserva explícitamente el dato del primer intento: corregir después de
    // una equivocación no transforma la comprobación en autónoma.
    event.firstAttemptCorrect=result.firstAttemptCorrect===true;
    engine.applyAttempt(profile,exercise,event,{maxDifficulty:skillMaxDifficulty(exercise.habilidad)});
    markExerciseUsedToday(pid,exercise.id);
    saveState();refreshChallengeIndicators();
  }


  // Recorrido corto, accesible por perfil durante la semana 24–30/11/2026.
  // El plan es una propuesta, nunca bloquea una fecha posterior y no reinicia
  // las actividades previas. Los resultados y borradores se sincronizan a través
  // del estado familiar que ya utiliza Supabase.

  // Refuerzo final personalizado del sábado 28/11: tres repasos breves por perfil.
  // La explicación se revela tras responder y debe confirmarse como leída para
  // habilitar la siguiente consigna. No actualiza el dominio ni borra historial.
  // Tarjetas de devolución privadas para leer antes del repaso del sábado.
  // Se priorizan fortalezas y procedimientos, sin puntajes ni comparaciones.

  // Transferencia opcional tras completar el repaso del sábado.
  // No modifica la jornada terminada ni pide repetir las consignas originales.
  const SATURDAY_EXTRA={
    p1:[
      {id:'SAT26-AX-01',title:'¿Cuánto pago con descuento?',
       prompt:'Una bicicleta cuesta $30.000 y tiene 10 % de descuento. ¿Cuál es el precio FINAL que se paga?',
       steps:[
         'El precio de $30.000 representa el 100 %.',
         'Regla de tres: 100 % → $30.000; 10 % → x. Entonces x = 30.000 × 10 ÷ 100 = $3.000.',
         '$3.000 es lo que te DESCUENTAN, no lo que pagás.',
         'Restá: 30.000 − 3.000 = 27.000. Precio final: $27.000.'
       ]},
      {id:'SAT26-AX-02',title:'Un segundo descuento para comprobar',
       prompt:'Un pantalón cuesta $24.000 y tiene 25 % de descuento. ¿Cuánto tenés que PAGAR después del descuento?',
       steps:[
         'El precio original de $24.000 es el 100 %. El descuento es el 25 %.',
         'Regla de tres: 100 % → $24.000; 25 % → x. x = 24.000 × 25 ÷ 100 = $6.000.',
         '$6.000 es solo la rebaja. Para saber cuánto pagás, restá el descuento.',
         '24.000 − 6.000 = 18.000. Precio final: $18.000.'
       ]},
      {id:'SAT26-AX-03',title:'Lo que sobra es lo que repartimos',
       prompt:'Hay 60 cuadernos. Se utilizan 2/3 para una actividad. Los que QUEDAN se guardan en paquetes de 5. ¿Cuántos paquetes completos se forman?',
       steps:[
         'Calculá los usados: 2/3 de 60 = 60 ÷ 3 × 2 = 40 cuadernos.',
         'La pregunta no pide los usados. Calculá los restantes: 60 − 40 = 20.',
         'Agrupá los 20 restantes en paquetes de 5: 20 ÷ 5 = 4.',
         'Respuesta: 4 paquetes. Preguntate siempre qué cantidad te pide el último paso.'
       ]}
    ],
    p2:[
      {id:'SAT26-VX-01',title:'Valor posicional en otra cuenta',
       prompt:'Calculá 45,6 ÷ 100. Escribí el resultado usando coma decimal.',
       steps:[
         'Dividir por 100 significa mover la coma dos lugares a la izquierda.',
         '45,6 pasa primero a 4,56 y después a 0,456.',
         'Resultado: 0,456. Es menor que 45,6 porque dividiste, no multiplicaste.'
       ]},
      {id:'SAT26-VX-02',title:'Litros y mililitros en un problema',
       prompt:'Una jarra tiene 1,5 litros de jugo. Se sirven 350 mililitros. ¿Cuántos mililitros QUEDAN en la jarra?',
       steps:[
         'Primero expresá todo en la misma unidad: 1,5 litros = 1.500 mililitros.',
         'Restá lo servido: 1.500 − 350 = 1.150.',
         'Quedan 1.150 mililitros. Comprobá que queda menos de lo que había al comienzo.'
       ]}
    ]
  };
  // Refuerzo de Lengua tras los simulacros del domingo: exclusivamente individual, sin nota.
  // Repaso del lunes: las frases originales son citas literales de los escritos
  // entregados. Las revisiones son ejemplos posibles, no respuestas a otro examen.
  // Convención única para los diálogos del repaso: dos puntos y comillas dobles " ".
  const MONDAY_TIPS={
    p1:[
      {id:'dialogo',title:'Diálogos con dos puntos y comillas',
       lead:'Este es el diálogo que escribiste en el simulacro, tal como lo entregaste.',
       original:'Mora dijo, vamos a abrir la biblioteca, TOmás repondió, entonces busquemos ayuda.',
       corrected:'Mora dijo: "Vamos a abrir la biblioteca". Tomás respondió: "Entonces busquemos ayuda".',
       explanation:'Para este repaso, usá una sola forma: quién habla + dos puntos (:) + comillas dobles ("). Empezá con mayúscula lo que dice cada personaje. Al terminar la oración, colocá el punto después de las comillas.',
       note:'Fijate también en la escritura de Tomás y respondió.'},
      {id:'admiracion',title:'Admiración e interrogación en un relato',
       lead:'En tu historia de Julia y Nani ya usaste signos de admiración.',
       original:'¡no estaba por nundún lado!',
       corrected:'¡No estaba por ningún lado!',
       explanation:'En español, una exclamación se abre con ¡ y se cierra con !. Una pregunta se abre con ¿ y se cierra con ?. Si esos signos pertenecen a las palabras de un personaje, se escriben dentro de las comillas.',
       note:'No hace falta sumar otro punto inmediatamente después del signo de admiración si la exclamación es una oración independiente.'},
      {id:'puntos',title:'Separar las acciones para que se entienda',
       lead:'Este fragmento también es de tu narración original.',
       original:'Lo único que lograron ver fue su peluche Olaf pero en la vereda de la calle, ahi se dieron cuenta de lo quehabía pasado',
       corrected:'Lo único que lograron ver fue su peluche Olaf, pero estaba en la vereda de la calle. Ahí se dieron cuenta de lo que había pasado.',
       explanation:'Cuando cambia la acción, podés poner un punto y empezar otra oración. También revisá las tildes y los espacios entre palabras.',
       note:'El ejemplo propone una forma de ordenar tus ideas: la historia sigue siendo tuya.'},
      {id:'ortografia',title:'G y J: la regla que te ayuda',
       lead:'En los desafíos ya corregiste varias formas de los mismos verbos.',
       original:'exijió',
       corrected:'exigió',
       explanation:'Muchos verbos terminados en -ger y -gir se escriben con G: proteger, recoger, dirigir, exigir (hay excepciones como tejer). En algunas formas usan J para conservar el sonido: yo protejo, yo dirijo. Pero: ella dirige, él exigió, ellos recogieron.',
       note:'Atajo: exigió se escribe con G, aunque pueda confundirse por su sonido.'},
      {id:'revisar',title:'Cinco preguntas antes de entregar',
       lead:'Ya terminaste el entrenamiento. Esta última tarjeta es una lista para recordar, no otro ejercicio.',
       explanation:'¿Respondí lo que me preguntan? ¿Usé dos puntos y comillas en los diálogos? ¿Abrí y cerré los signos de pregunta y admiración? ¿Separé las oraciones largas? ¿Revisé las tildes y las palabras con G/J?',
       note:'Reservá unos minutos para releer. Ahora sí: descansá y confiá en lo que aprendiste.'}
    ],
    p2:[
      {id:'dialogo',title:'Diálogos con dos puntos y comillas',
       lead:'Este es el diálogo que escribiste en el simulacro, tal como lo entregaste.',
       original:'Mora dijó - vamos a abror la biblioteca -. Tomás respondió - entonces busquemos ayuda-.',
       corrected:'Mora dijo: "Vamos a abrir la biblioteca". Tomás respondió: "Entonces busquemos ayuda".',
       explanation:'Para este repaso, usá una sola forma: quién habla + dos puntos (:) + comillas dobles ("). Empezá con mayúscula lo que dice cada personaje. El punto de la oración va después de las comillas.',
       note:'Revisá dijo (sin tilde), abrir y las mayúsculas.'},
      {id:'admiracion',title:'Admiración e interrogación en un relato',
       lead:'Al final de tu historia de Maxi escribiste esta frase.',
       original:'Qué alivio.',
       corrected:'¡Qué alivio!',
       explanation:'Si querés expresar con más fuerza el alivio del personaje, podés usar ¡ al comienzo y ! al final. Tu versión con punto también puede ser válida; aquí practicamos una opción expresiva. Las preguntas llevan ¿ y ?.',
       note:'Si el personaje lo dijera dentro de un diálogo, los signos irían dentro de las comillas.'},
      {id:'puntos',title:'Separar las acciones para que se entienda',
       lead:'Este fragmento también es de tu narración original.',
       original:'Maxi se desesperó, además el no tenía otro medio de transporte más que el colectivo, así que se puso a caminar',
       corrected:'Maxi se desesperó. Además, él no tenía otro medio de transporte más que el colectivo. Así que se puso a caminar.',
       explanation:'Cuando hay muchas acciones seguidas, separalas con puntos para que el texto sea más claro. Él lleva tilde cuando es pronombre; además también lleva tilde.',
       note:'Podés usar otra puntuación correcta si las ideas quedan claras.'},
      {id:'inferencia',title:'Al leer: ¿antes o después?',
       lead:'En tu simulacro contestaste pensando en lo que sentía Tomás antes de que llegara la primera visitante.',
       original:'Que no se iba a poder hacer el evento',
       corrected:'Cuando llegó la primera visitante, Tomás pudo pensar que la biblioteca sí recibiría personas, porque alguien se acercó a pesar de la lluvia.',
       explanation:'Buscá la palabra que marca el momento de la pregunta: antes, cuando, después. Si el personaje estaba preocupado pero sonrió al ver llegar a alguien, la pregunta puede estar pidiendo interpretar ese cambio.',
       note:'No memorices la respuesta: recordá leer qué momento te están preguntando.'},
      {id:'revisar',title:'Cinco preguntas antes de entregar',
       lead:'Ya terminaste el entrenamiento. Esta última tarjeta es una lista para recordar, no otro ejercicio.',
       explanation:'¿Respondí sobre el momento que pregunta la consigna? ¿Usé dos puntos y comillas en los diálogos? ¿Abrí y cerré los signos de pregunta y admiración? ¿Separé las oraciones largas? ¿Revisé las tildes y la escritura de las palabras?',
       note:'Reservá unos minutos para releer. Ahora sí: descansá y confiá en lo que aprendiste.'}
    ]
  };

  const SUNDAY_LANGUAGE_REVIEW={
    p1:[
      {id:'SUN26-LA-01',title:'G y J en formas verbales',
       prompt:'Completá con G o J y escribí las cuatro palabras enteras: 1) Yo prote_o a mi perrita. 2) La bibliotecaria diri_e la visita. 3) Ayer la maestra exi_ió silencio. 4) Los chicos reco_ieron los papeles.',
       model:[
         '1) protejo: primera persona del verbo proteger.',
         '2) dirige: del verbo dirigir; en esta forma se escribe con G.',
         '3) exigió: del verbo exigir, en pasado; mantiene la G y lleva tilde.',
         '4) recogieron: del verbo recoger; se escribe con G.'
       ]},
      {id:'SUN26-LA-02',title:'Concordancia y diálogo',
       prompt:'Reescribí correctamente estas dos oraciones. 1) Los niños preparó los carteles y la maestra les dió un consejo. 2) Lola dijo encontré la llave Pedro respondió entonces podemos entrar.',
       model:[
         '1) Los niños prepararon los carteles y la maestra les dio un consejo. «Prepararon» concuerda con «los niños»; «dio» no lleva tilde.',
         '2) Lola dijo: «Encontré la llave». Pedro respondió: «Entonces podemos entrar». Cada intervención debe quedar bien separada y puntuada.'
       ]},
      {id:'SUN26-LA-03',title:'Releer y corregir mi narración',
       prompt:'Este fragmento es de TU narración, copiado tal como lo escribiste. Reescribilo corrigiendo ortografía y puntuación, sin cambiar la historia: «La buscaron por toda la casa acompañados de los sollosos de julia, ¡no estaba por nundún lado!, ni abajo de la cama, tampoco en el lavadero y ni unsolo rastro en la cochera, qué llena de cachibaches tampoco se veía mucho.»',
       model:[
         'Una posible revisión: «La buscaron por toda la casa, acompañados de los sollozos de Julia. ¡No estaba por ningún lado! No estaba debajo de la cama ni en el lavadero. Tampoco encontraron un solo rastro en la cochera, que estaba llena de cachivaches y donde casi no se veía nada».',
         'Compará con lo que escribiste: sollozos, Julia con mayúscula, ningún, un solo, cachivaches y que (sin tilde en ese caso). Para que se entienda mejor, separá las acciones en oraciones cortas.',
         'No hay una única manera de puntuar el relato. Lo importante es conservar tu voz y los hechos de tu historia mientras revisás.'
       ]}
    ],
    p2:[
      {id:'SUN26-LV-01',title:'Inferir en el momento exacto',
       prompt:'Leé el fragmento: «Antes de abrir la feria, Leo pensaba que no iría nadie. Cuando vio llegar a dos vecinos con sus libros, dejó de mirar el reloj y sonrió». ¿Qué pudo pensar Leo CUANDO llegaron los vecinos? Justificá usando un detalle del texto.',
       model:[
         'Una respuesta posible: «Pensó que sí habría visitantes y que la feria podría funcionar, porque llegaron dos vecinos y él sonrió».',
         'La clave es responder sobre lo que Leo piensa DESPUÉS de ver llegar a las personas, no sobre la preocupación que tenía antes.'
       ]},
      {id:'SUN26-LV-02',title:'Puntuar diálogos y elegir la forma verbal',
       prompt:'Reescribí correctamente: «nora dijó hoy abrimos el taller ana respondió yo busco las llaves. La coordinadora dirije a los grupos». Separá las intervenciones, corregí las tildes y revisá la forma del último verbo.',
       model:[
         'Una versión correcta: «Nora dijo: “Hoy abrimos el taller”. Ana respondió: “Yo busco las llaves”. La coordinadora dirige a los grupos».',
         'Recordá que «dijo» no lleva tilde y que la forma «dirige», de dirigir, se escribe con G. Usá dos puntos y comillas, o rayas de diálogo bien colocadas.'
       ]},
      {id:'SUN26-LV-03',title:'Revisar un párrafo propio',
       prompt:'Este fragmento es de TU narración, copiado tal como lo escribiste. Reescribilo corrigiendo ortografía y puntuación, sin cambiar lo que pasa: «hací que se sentó en un banco de una plazaa a pensar que podía hacer y afortuandamente tuvo una idea ir a la parada a busar untaxi, cómo no se le había ocurrido antes, tomó un taxi y lledó al trabajo 2 minutos antes. Qué alivio.»',
       model:[
         'Una posible revisión: «Así que se sentó en un banco de una plaza a pensar qué podía hacer. Afortunadamente, tuvo una idea: ir a la parada a buscar un taxi. ¿Cómo no se le había ocurrido antes? Tomó un taxi y llegó al trabajo dos minutos antes. ¡Qué alivio!»',
         'Revisá: así, plaza, qué podía hacer, afortunadamente, buscar, un taxi y llegó. Los puntos y signos de pregunta separan las acciones y hacen más clara la historia.',
         'Este ejemplo no cambia tu argumento: el taxi sigue siendo la solución que encontró Maxi. Tu forma de escribir puede ser distinta si la puntuación y las palabras están bien.'
       ]}
    ]
  };

  // Tres tarjetas breves de devolución por perfil; sin calificaciones ni comparaciones.
  const SATURDAY_FEEDBACK={
    p1:[
      {title:'¡Mirá todo lo que ya sabés!',
       body:'En el simulacro resolviste muy bien fracciones, operaciones con decimales, conversiones de medidas y problemas de perímetros y circunferencia. También pudiste combinar varias cuentas para llegar a un resultado.',
       closing:'Esa manera de pensar te va a servir mucho en el examen.'},
      {title:'Cuatro detalles para aprender mejor',
       body:'Los desafíos de hoy te van a ayudar a revisar:',
       focus:[
         'MCM: cuando dos colectivos pasan cada cierta cantidad de minutos, buscá el primer múltiplo que comparten.',
         'Problemas de reparto: distinguí cuánto se usó de cuánto queda antes de dividir.',
         'Ángulos: los suplementarios suman 180°; los complementarios, 90°.',
         'Descuentos: con la regla de tres calculá el porcentaje y después restalo para encontrar el precio final.'
       ]},
      {title:'¿Cómo aprovechar los desafíos?',
       body:'Leé con calma qué te pregunta cada problema. Hacé las cuentas en papel si te ayuda y comprobá si la respuesta tiene sentido.',
       closing:'Después de responder, leé la explicación completa, incluso si acertaste. No se trata de hacer más y más ejercicios: se trata de comprender esos pequeños detalles. ¡Confiá en lo que aprendiste!'}
    ],
    p2:[
      {title:'¡Resolviste problemas importantes!',
       body:'En el simulacro resolviste bien los problemas más largos: perímetros, circunferencia, una compra con decimales y un reparto de cantidades. También encontraste cuándo volvían a coincidir dos colectivos.',
       closing:'Pudiste elegir operaciones y unir varios pasos para resolver. Eso es una fortaleza.'},
      {title:'Tres detalles para aprender mejor',
       body:'Los desafíos de hoy te van a ayudar a revisar:',
       focus:[
         'División por 100: observá hacia dónde se mueve la coma y comprobá el resultado.',
         'Litros y mililitros: recordá que 1 litro equivale a 1.000 mililitros.',
         'Fracciones: si piden una fracción irreducible, simplificá hasta que no se pueda reducir más.'
       ]},
      {title:'¿Cómo aprovechar los desafíos?',
       body:'Antes de empezar una cuenta, prestá atención a las palabras «convertí», «simplificá» y «justificá». A veces el resultado es correcto, pero falta explicar por qué.',
       closing:'Después de cada respuesta, leé la explicación paso a paso, aunque hayas acertado. Ya sabés resolver problemas difíciles; ahora vamos a cuidar esos detalles.'}
    ]
  };

  const SATURDAY_REMEDIAL={
    p1:[
      {id:'SAT26-A-04',title:'Descuento con regla de tres simple',
        prompt:'Una mochila cuesta $40.000 y tiene un 15 % de descuento. Usá una regla de tres simple para calcular el descuento y escribí cuál es el PRECIO FINAL de la mochila.',
        steps:[
          'El precio original ($40.000) representa el 100 %. El 15 % es la parte que vamos a descontar.',
          'Armá la regla de tres: 100 % → $40.000; 15 % → x. Calculá x = 40.000 × 15 ÷ 100 = $6.000.',
          '¡Atención! $6.000 es el DESCUENTO, no el precio que vas a pagar. Restalo al precio original: 40.000 − 6.000 = 34.000.',
          'Respuesta: el precio final es $34.000. Para comprobar: tiene que ser menor que $40.000.'
        ]},

      {id:'SAT26-A-01',title:'¿Cuándo vuelven a coincidir?',
        prompt:'Dos colectivos pasan por la misma parada: uno cada 6 minutos y otro cada 8 minutos. Si acaban de pasar juntos, ¿dentro de cuántos minutos volverán a coincidir?',
        steps:[
          'Anotá los primeros múltiplos de 6: 6, 12, 18, 24, 30…',
          'Anotá los primeros múltiplos de 8: 8, 16, 24, 32…',
          'El primer número que aparece en ambas listas es 24. Eso es el mínimo común múltiplo (MCM).',
          'Respuesta: vuelven a coincidir dentro de 24 minutos.'
        ]},
      {id:'SAT26-A-02',title:'Primero lo usado, después lo que queda',
        prompt:'En una caja hay 50 lápices. Se utilizan 2/5 para una actividad. Los lápices restantes se guardan en paquetes de 10. ¿Cuántos paquetes completos se forman?',
        steps:[
          'Calculá cuánto se utilizó: 2/5 de 50 = 50 ÷ 5 × 2 = 20 lápices.',
          'La consigna pregunta por los que QUEDAN, no por los que se usaron: 50 − 20 = 30 lápices.',
          'Formá paquetes de 10 con los 30 restantes: 30 ÷ 10 = 3.',
          'Respuesta: se forman 3 paquetes completos.'
        ]},
      {id:'SAT26-A-03',title:'Suplementario no es complementario',
        prompt:'Un ángulo mide 120°. ¿Cuántos grados mide su ángulo suplementario?',
        steps:[
          'Dos ángulos suplementarios suman 180°.',
          'Restá al ángulo llano el que ya conocés: 180° − 120° = 60°.',
          'Respuesta: 60°. Recordá la diferencia: los complementarios suman 90° y los suplementarios suman 180°.'
        ]}
    ],
    p2:[
      {id:'SAT26-V-01',title:'Dividir por 100 sin perder cifras',
        prompt:'Calculá 36,8 ÷ 100. Escribí el resultado con coma decimal.',
        steps:[
          'Dividir por 100 hace que cada cifra valga cien veces menos: la coma se desplaza dos lugares a la izquierda.',
          'Primer lugar: 36,8 pasa a 3,68.',
          'Segundo lugar: 3,68 pasa a 0,368.',
          'Respuesta: 0,368. Comprobación: 0,368 × 100 = 36,8.'
        ]},
      {id:'SAT26-V-02',title:'De litros a mililitros',
        prompt:'Una jarra contiene 2,6 litros de agua. ¿Cuántos mililitros contiene?',
        steps:[
          'Recordá la equivalencia: 1 litro = 1.000 mililitros.',
          'Para pasar de litros a mililitros, multiplicá por 1.000.',
          '2,6 × 1.000 = 2.600.',
          'Respuesta: 2.600 mL. El resultado debe ser mayor porque el mililitro es una unidad más pequeña.'
        ]},
      {id:'SAT26-V-03',title:'Una fracción que ya no se reduce',
        prompt:'Simplificá 15/40 hasta obtener una fracción irreducible.',
        steps:[
          'Buscá un número que divida a 15 y a 40. Ambos son divisibles por 5.',
          'Dividí numerador y denominador por el MISMO número: 15 ÷ 5 = 3 y 40 ÷ 5 = 8.',
          'La fracción simplificada es 3/8.',
          'Como 3 y 8 no tienen divisores comunes mayores que 1, 3/8 es irreducible. Si te piden justificar, explicá este último paso.'
        ]}
    ]
  };
  const WEEK_DATES=['2026-11-24','2026-11-25','2026-11-26',
    '2026-11-27','2026-11-28','2026-11-29','2026-11-30'];
  const WEEK_LABELS=['Mar 24','Mié 25','Jue 26','Vie 27','Sáb 28','Dom 29','Lun 30'];
  const WEEK_PLAN={
    '2026-11-24':{
      p1:{heading:'Comprobación y refuerzo de conversión · Matemática',
        intro:'Ya resolviste la comprobación inicial. Si terminaste, seguí con siete problemas diferentes de conversión y capacidad, con pistas disponibles.',
        tasks:[{id:'comprobacion-m',label:'Comprobación inicial de Matemática',detail:'Siete problemas compartidos, sin pistas al primer intento. Si ya los resolviste, no tenés que repetirlos.',action:'check:M:transferencia'},
          {id:'conversion-personal',label:'Refuerzo personal: fracciones y capacidad',detail:'Siete problemas originales de conversión fracción-decimal y medidas de capacidad.',action:'model:X:A'}]},
      p2:{heading:'Comprobación y refuerzo de divisiones · Matemática',
        intro:'Ya comenzaste la comprobación inicial. Al terminar, tenés siete problemas nuevos de división y valor posicional, con pistas disponibles.',
        tasks:[{id:'comprobacion-m',label:'Comprobación inicial de Matemática',detail:'Siete problemas compartidos, sin pistas al primer intento. Continuá únicamente si te falta alguno.',action:'check:M:transferencia'},
          {id:'division-personal',label:'Refuerzo personal: divisiones y valor posicional',detail:'Siete problemas originales de divisiones con decimales, repartos y medidas de masa.',action:'model:Y:A'}]}
    },
    '2026-11-25':{
      p1:{heading:'A1 · Conversión avanzada',intro:'Siete problemas de varios pasos, con explicación del procedimiento. Este bloque reemplaza los refuerzos anteriores de hoy.',
        tasks:[{id:'final-A1',label:'Conversión avanzada de fracciones y decimales',detail:'7 consignas · 25–30 minutos. Escribí cómo resolviste cada situación.',action:'final:A1'}]},
      p2:{heading:'V1 · Circunferencia avanzada',intro:'Siete situaciones con esquemas, cálculo inverso y decisiones sobre qué operación utilizar.',
        tasks:[{id:'final-V1',label:'Circunferencia y problemas complejos',detail:'7 consignas · 25–30 minutos. Elegí y justificá el procedimiento.',action:'final:V1'}]}
    },
    '2026-11-26':{
      p1:{heading:'Medidas, Lengua y lectura breve',intro:'Empezá por lo que ya conocés. Hacé una pausa entre materias. Lo adicional es totalmente opcional; no hace falta terminarlo para completar el día.',
        tasks:[{id:'final-A2',label:'Magnitudes y problemas',detail:'5 consignas principales, de menor a mayor dificultad. Anotá las cuentas en papel si preferís.',action:'final:A2',extraLabel:'2 ejercicios adicionales, con acompañamiento si lo necesitás.'},
          {id:'final-L1A',label:'Corrección de oraciones y conectores',detail:'3 consignas principales. Tu texto se revisará con una persona adulta.',action:'final:L1A',extraLabel:'1 párrafo adicional, para revisar en compañía.'},
          {id:'lectura-breve',label:'Lectura breve',detail:'Leé el texto y respondé tres preguntas en tu cuaderno o acá, sin puntaje.',action:'note:lectura-breve'}]},
      p2:{heading:'Divisiones, Lengua y lectura breve',intro:'Empezá por las cuentas que ya sabés resolver. Hacé una pausa entre materias. Los ejercicios adicionales no son necesarios para completar el día.',
        tasks:[{id:'final-V2',label:'Divisiones decimales y valor posicional',detail:'2 consignas principales. Las pistas están disponibles si las necesitás.',action:'final:V2',extraLabel:'2 ejercicios adicionales: un reparto con suma y otro con más cifras decimales. Solo si te sentís con ganas.'},
          {id:'final-L1V',label:'Acentuación y corrección integral',detail:'3 consignas principales. Revisá una cosa por vez: tildes, concordancia y signos.',action:'final:L1V',extraLabel:'2 textos adicionales, mejor con acompañamiento adulto.'},
          {id:'lectura-breve',label:'Lectura breve',detail:'Leé el texto y respondé tres preguntas en tu cuaderno o acá, sin puntaje.',action:'note:lectura-breve'}]}
    },
    '2026-11-27':{
      p1:{heading:'Simulacro de Matemática',intro:'60 minutos · papel · resolución individual. Sin calculadora ni pistas.',
        tasks:[{id:'simulacro-m',label:'Simulacro completo de Matemática',detail:'Leé las consignas en pantalla, resolvé en tu cuaderno y escribí el resultado de cada una en la app.',action:'paper:simulacro-m'}]},
      p2:{heading:'Simulacro de Matemática',intro:'60 minutos · papel · resolución individual. Sin calculadora ni pistas.',
        tasks:[{id:'simulacro-m',label:'Simulacro completo de Matemática',detail:'Leé las consignas en pantalla, resolvé en tu cuaderno y escribí el resultado de cada una en la app.',action:'paper:simulacro-m'}]}
    },
    '2026-11-28':{
      p1:{heading:'Cierre de Matemática · segundo simulacro',intro:'El refuerzo ya realizado se conserva. Si querés cerrar Matemática, tenés un segundo examen de 60 minutos, sin pistas ni corrección durante la prueba.',
        tasks:[{id:'revision-m',label:'Descuentos, MCM, repartos y ángulos',detail:'4 consignas breves de repaso ya realizadas. No necesitás repetirlas.',action:'remedial:p1'},
          {id:'simulacro-m2',label:'Segundo simulacro completo de Matemática',detail:'16 consignas · 100 puntos · 60 minutos. Primero leé los consejos; después resolvé sola, en papel y en la app, sin ayudas.',action:'paper:simulacro-m2'}]},
      p2:{heading:'Cierre de Matemática · segundo simulacro',intro:'El refuerzo ya realizado se conserva. Si querés cerrar Matemática, tenés un segundo examen de 60 minutos, sin pistas ni corrección durante la prueba.',
        tasks:[{id:'revision-m',label:'Decimales, litros y fracciones irreducibles',detail:'3 consignas de repaso ya realizadas. No necesitás repetirlas.',action:'remedial:p2'},
          {id:'simulacro-m2',label:'Segundo simulacro completo de Matemática',detail:'16 consignas · 100 puntos · 60 minutos. Primero leé los consejos; después resolvé sola, en papel y en la app, sin ayudas.',action:'paper:simulacro-m2'}]}
    },
    '2026-11-29':{
      p1:{heading:'Simulacro y cierre de Lengua',intro:'Después del simulacro, un repaso breve de ortografía, puntuación y escritura. No hace falta repetir la prueba.',
        tasks:[{id:'simulacro-l',label:'Simulacro completo de Lengua',detail:'Incluye producción escrita. La corrección requiere lectura adulta.',action:'paper:simulacro-l'},
          {id:'revision-l',label:'Tres desafíos de Lengua para cerrar',detail:'15–20 minutos · G/J, concordancia y diálogo, corrección de un fragmento narrativo. Primero respondé; después revisá el ejemplo.',action:'language-review:p1'}]},
      p2:{heading:'Simulacro y cierre de Lengua',intro:'Después del simulacro, un repaso breve de lectura atenta, puntuación y escritura. No hace falta repetir la prueba.',
        tasks:[{id:'simulacro-l',label:'Simulacro completo de Lengua',detail:'Incluye producción escrita. La corrección requiere lectura adulta.',action:'paper:simulacro-l'},
          {id:'revision-l',label:'Tres desafíos de Lengua para cerrar',detail:'15–20 minutos · inferencias, puntuación y forma verbal, corrección de un fragmento narrativo. Primero respondé; después revisá el ejemplo.',action:'language-review:p2'}]}
    },
    '2026-11-30':{
      p1:{heading:'Últimos consejos para Lengua',intro:'10–15 minutos. Tarjetas para leer con ejemplos de TU propia escritura. No hay notas ni ejercicios para entregar.',
        tasks:[{id:'tips-l',label:'Mis cinco tarjetas de repaso final',detail:'Diálogos, admiración, puntos, G/J y lista de revisión. Al terminar, descansá.',action:'monday-tips:p1'}]},
      p2:{heading:'Últimos consejos para Lengua',intro:'10–15 minutos. Tarjetas para leer con ejemplos de TU propia escritura. No hay notas ni ejercicios para entregar.',
        tasks:[{id:'tips-l',label:'Mis cinco tarjetas de repaso final',detail:'Diálogos, admiración, puntos, comprensión inferencial y lista de revisión. Al terminar, descansá.',action:'monday-tips:p2'}]}
    }
  };
  let selectedWeekDate=null;
  function cordobaDayKey(){
    const pieces=new Intl.DateTimeFormat('en-US',{
      timeZone:'America/Argentina/Cordoba',year:'numeric',month:'2-digit',day:'2-digit'
    }).formatToParts(new Date());
    const value=Object.fromEntries(pieces.filter(p=>p.type!=='literal').map(p=>[p.type,p.value]));
    return value.year+'-'+value.month+'-'+value.day;
  }
  function displayedWeekDate(){
    const today=cordobaDayKey();
    return WEEK_DATES.includes(selectedWeekDate)?selectedWeekDate:
      WEEK_DATES.includes(today)?today:WEEK_DATES[0];
  }
  function weekItems(profileId,date){
    return WEEK_PLAN[date]?.[profileId]?.tasks||[];
  }
  function weekTaskStatus(profile,task,date){
    if(!profile)return 'locked';
    const parts=task.action.split(':');
    if(parts[0]==='final'){
      const status=finalBlockStatus(profile,parts[1]);
      return status;
    }
    if(parts[0]==='check'){
      const area=parts[1],phase=parts[2];
      const progress=checkState(profile,area,phase);
      return progress.state==='completed'?'completed':
        progress.state==='active'?'active':progress.state==='waiting'?'waiting':'pending';
    }
    if(parts[0]==='model'){
      const block=parts[1],round=parts[2];
      if(completedModelRounds(profile,block).has(round))return 'completed';
      return (profile.evidence||[]).some(e=>String(e.exerciseId||'').startsWith('MB26-'+block+'-'+round+'-'))
        ?'active':'pending';
    }
    if(parts[0]==='ortho'){
      const block=parts[1],round=parts[2];
      if(completedOrthographyRounds(profile,block).has(round))return 'completed';
      return (profile.evidence||[]).some(e=>String(e.exerciseId||'').startsWith('MO26-'+block+'-'+round+'-'))
        ?'active':'pending';
    }
    if(parts[0]==='monday-tips'){
      if(task.id!=='tips-l'||date!=='2026-11-30'||!MONDAY_TIPS[parts[1]])return 'locked';
      const progress=profile.weekTipProgress?.[date]?.[task.id];
      return progress?.doneAt?'completed':Number(progress?.page)>0?'active':'pending';
    }
    if(parts[0]==='language-review'){
      const questions=SUNDAY_LANGUAGE_REVIEW[parts[1]];
      if(!questions||task.id!=='revision-l'||date!=='2026-11-29')return 'locked';
      const items=profile.weekLanguageResponses?.[date]?.[task.id]?.items||{};
      if(questions.every(q=>Boolean(items[q.id]?.modelReadAt)))return 'completed';
      return questions.some(q=>Boolean(items[q.id]?.answerText))?'active':'pending';
    }
    if(parts[0]==='remedial'){
      const questions=SATURDAY_REMEDIAL[parts[1]];
      if(!questions)return 'locked';
      const items=profile.weekRemedialResponses?.[date]?.[task.id]?.items||{};
      if(questions.every(q=>Boolean(items[q.id]?.explanationViewedAt)))return 'completed';
      return questions.some(q=>Boolean(items[q.id]?.answerText))?'active':'pending';
    }
    if(parts[0]==='writing')return profile.weekWriting?.[date]?.text?'completed':'pending';
    return profile.weekLog?.[date]?.[task.id]?'completed':'pending';
  }
  function weekStatusLabel(status,task){
    if(status==='completed')return task.action.startsWith('monday-tips:')?'Consejos leídos · cierre listo':
      task.action.startsWith('language-review:')?'Desafíos realizados · modelos revisados':
      task.action==='paper:simulacro-m2'?'Entregado · revisión adulta pendiente':
      task.action.startsWith('remedial:')?'Repaso terminado · explicaciones leídas':
      task.action.startsWith('paper:')?'Realizado en papel · sin corregir':
      task.action.startsWith('final:')?'Realizado · revisión adulta pendiente':'Realizado';
    if(status==='active')return 'En curso';
    if(status==='waiting')return 'Disponible más adelante';
    if(status==='locked')return 'Elegí un perfil';
    return 'Por hacer';
  }
  function weekActivityAction(profile,task,date,status){
    const action=task.action;
    if(action.startsWith('remedial:'))return renderSaturdayRemedial(profile,task,date,status);
    if(action.startsWith('language-review:'))return renderSundayLanguageReview(profile,task,date,status);
    if(action.startsWith('monday-tips:'))return renderMondayTips(profile,task,date);
    if(action==='writing'){
      const draft=profile.weekWriting?.[date]?.text||'';
      return '<label class="week-write-label" for="week-writing-input">Tu narración (no se califica automáticamente)</label>'+
        '<textarea id="week-writing-input" rows="7" maxlength="3500" placeholder="Una tarde, cuando llegamos al lugar...">'+escapeHtml(draft)+'</textarea>'+
        '<button class="secondary-button" type="button" data-week-action="save-writing" data-week-date="'+date+'">Guardar borrador</button>'+
        (profile.weekWriting?.[date]?.at?'<small>Último guardado: '+new Date(profile.weekWriting[date].at).toLocaleString('es-AR')+'</small>':'');
    }
    if(action.startsWith('paper:')){
      const subject=action.slice(6),file=subject==='simulacro-m'?'./simulacro-final-matematica.html':
        subject==='simulacro-m2'?'./simulacro-final-matematica-2.html':'./simulacro-final-lengua.html';
      if(subject==='simulacro-m'||subject==='simulacro-m2'){
        if(subject==='simulacro-m2'&&!profile.weekExamIntros?.[date]?.[task.id]?.readAt){
          return renderSecondMockIntro(date);
        }
        const pid=primaryProfileId(),open=screenExamOpen?.pid===pid&&screenExamOpen.date===date&&screenExamOpen.taskId===task.id;
        const saved=profile.weekExamResponses?.[date]?.[task.id];
        return '<div class="week-actions"><button class="primary-button" type="button" data-week-action="open-screen:'+task.id+'" data-week-date="'+date+'">'+
          (open?'Ocultar respuestas':saved?.submittedAt?'Ver respuestas entregadas':'Responder en pantalla')+'</button>'+
          '<a class="secondary-button week-print-link" href="'+file+'" target="_blank" rel="noopener">Ver modelo completo</a>'+
          '<button class="secondary-button" type="button" data-week-action="mark:'+task.id+'" data-week-date="'+date+'"'+
          (status==='completed'?' disabled':'')+'>'+(status==='completed'?'Actividad registrada':'Si lo hiciste solo en papel')+'</button></div>'+
          '<small>Resolvé en tu cuaderno y escribí solo los resultados en los recuadros. Sin pistas ni correcciones durante la prueba.</small>'+
          (open?'<div class="week-exam-mount" data-screen-exam-mount aria-live="polite">Preparando consignas…</div>':'');
      }
      return '<div class="week-actions"><a class="secondary-button week-print-link" href="'+file+'" target="_blank" rel="noopener">Abrir modelo imprimible</a>'+
        '<button class="primary-button" type="button" data-week-action="mark:'+task.id+'" data-week-date="'+date+'"'+
        (status==='completed'?' disabled':'')+'>'+ (status==='completed'?'Ya lo registré':'Lo realicé en papel')+'</button></div>'+
        '<small>El registro confirma la realización, no un puntaje ni una corrección.</small>';
    }
    if(action.startsWith('note:')){
      const note=profile.weekNotes?.[date]?.[task.id]||'';
      if(task.id==='lectura-breve')return '<blockquote class="orthography-sentence" lang="es">El sábado, Julia llegó temprano a la biblioteca del barrio. Había prometido devolver un libro, pero encontró la puerta cerrada. Vio un cartel que anunciaba que abrirían una hora más tarde porque estaban ordenando las estanterías. En vez de volver a casa, se sentó en la plaza y leyó el último capítulo. Cuando la biblioteca abrió, le contó a la bibliotecaria que le había gustado tanto el libro que quería recomendarlo a sus compañeros. La bibliotecaria le mostró una mesa donde podía dejar recomendaciones para otros lectores.</blockquote>'+
        '<ol><li>¿Por qué estaba cerrada la biblioteca?</li><li>¿Qué hizo Julia mientras esperaba?</li><li>¿Por qué pensás que quiso recomendar el libro? ¿Qué parte del texto te ayuda a responder?</li></ol>'+
        '<label class="week-write-label" for="week-note-input">Tus respuestas breves (o anotá que las respondiste en papel)</label>'+
        '<textarea id="week-note-input" rows="4" maxlength="750" placeholder="1. ... 2. ... 3. ...">'+escapeHtml(note)+'</textarea>'+
        '<button class="secondary-button" type="button" data-week-action="save-note:'+task.id+'" data-week-date="'+date+'">Guardar lectura</button>'+
        '<small>Sin puntaje automático. Una persona adulta puede conversar con vos sobre el texto.</small>';
      return '<label class="week-write-label" for="week-note-input">Anotá dos o tres aspectos para revisar</label>'+
        '<textarea id="week-note-input" rows="3" maxlength="750" placeholder="¿Qué procedimiento necesito recordar?">'+escapeHtml(note)+'</textarea>'+
        '<button class="secondary-button" type="button" data-week-action="save-note:'+task.id+'" data-week-date="'+date+'">Guardar nota</button>';
    }
    const mainButton='<button class="primary-button" type="button" data-week-action="'+escapeHtml(action)+'"'+
      (status==='completed'||status==='waiting'?' disabled':'')+'>'+
      (status==='completed'?'Actividad realizada':status==='active'?'Continuar':status==='waiting'?'Todavía no disponible':'Comenzar actividad')+'</button>';
    if(!task.extraLabel||!action.startsWith('final:'))return mainButton;
    const block=action.slice(6),extraStatus=finalBlockStatus(profile,block,true);
    return mainButton+'<details class="week-extra"><summary>Si querés practicar un poquito más (opcional)</summary><p>'+
      escapeHtml(task.extraLabel)+'</p><small>No cuenta como pendiente del día.</small> '+
      '<button class="secondary-button" type="button" data-week-action="final-extra:'+escapeHtml(block)+'"'+
      (status!=='completed'||extraStatus==='completed'?' disabled':'')+'>'+
      (extraStatus==='completed'?'Actividad adicional realizada':extraStatus==='active'?'Continuar adicional':'Practicar un poco más')+'</button></details>';
  }

  // La tarjeta de entrada se lee ANTES de la prueba: nunca muestra soluciones.
  function renderSecondMockIntro(date){
    return '<section class="week-mock2-card" aria-label="Consejos previos al segundo simulacro">'+
      '<p class="week-remedial-step">Antes de empezar · 60 minutos</p>'+
      '<h4>¡Ya sabés mucho! Prepará tu segundo simulacro.</h4>'+
      '<p>Esta prueba es para mostrar lo que aprendiste, no para practicar con pistas. Respirá, organizate y resolvé a tu ritmo.</p>'+
      '<strong>Consejos para hacer el examen</strong>'+
      '<ol>'+
      '<li>Leé la consigna entera. Prestá atención a palabras como «final», «quedan», «justificá» y «convertí».</li>'+
      '<li>Hacé los cálculos en papel; anotá el procedimiento cuando te lo pidan.</li>'+
      '<li>Si una pregunta no te sale enseguida, seguí con otra y después volvé.</li>'+
      '<li>Antes de escribir un resultado, comprobá las unidades y preguntate si tiene sentido.</li>'+
      '<li>Reservá los últimos cinco minutos para revisar. Sin calculadora, pistas ni explicaciones durante la prueba.</li>'+
      '</ol>'+
      '<label class="week-remedial-ack"><input type="checkbox" id="week-mock2-ready"> Leí los consejos y estoy lista para empezar</label>'+
      '<button class="primary-button" type="button" data-week-action="begin-mock2" data-week-date="'+date+'" disabled>Comenzar segundo simulacro</button>'+
      '</section>';
  }
  function handleSecondMockReady(event){
    if(!event.target?.matches?.('#week-mock2-ready'))return;
    const button=$('[data-week-action="begin-mock2"]');
    if(button)button.disabled=!event.target.checked;
  }

  // Simulacro de Matemática en pantalla: reutiliza el modelo original.
  // Se guarda por perfil sin puntuar ni modificar mastery o historial previo.
  async function loadScreenExamQuestions(taskId){
    const file=taskId==='simulacro-m'?'./simulacro-final-matematica.html':
      taskId==='simulacro-m2'?'./simulacro-final-matematica-2.html':null;
    if(!file)throw new Error('Simulacro desconocido.');
    if(screenExamQuestions[taskId])return screenExamQuestions[taskId];
    const response=await fetch(file);
    if(!response.ok)throw new Error('No se pudo abrir el simulacro.');
    const doc=new DOMParser().parseFromString(await response.text(),'text/html');
    const questions=[...doc.querySelectorAll('ol > li')].map((item,index)=>({
      number:index+1,points:item.querySelector('.points')?.textContent.trim()||'',
      prompt:item.querySelector('.prompt')?.innerHTML||''
    }));
    if(questions.length!==16||questions.some(q=>!q.prompt))throw new Error('No se encontraron las 16 consignas.');
    screenExamQuestions[taskId]=questions;
    return questions;
  }
  async function renderScreenExam(){
    const open=screenExamOpen,mount=$('[data-screen-exam-mount]');
    if(!open||!mount||activeMode!==open.pid)return;
    mount.textContent='Cargando consignas…';
    try{
      const questions=await loadScreenExamQuestions(open.taskId);
      if(!mount.isConnected||screenExamOpen!==open||activeMode!==open.pid)return;
      const record=state.profiles[open.pid].weekExamResponses?.[open.date]?.[open.taskId]||{};
      const answers=record.answers||{},submitted=Boolean(record.submittedAt);
      const answered=questions.filter(q=>String(answers[q.number]||'').trim()).length;
      const items=questions.map(q=>'<li class="week-exam-item">'+
        '<div class="week-exam-item-heading"><strong>Consigna '+q.number+'</strong><small>'+escapeHtml(q.points)+'</small></div>'+
        '<div class="week-exam-prompt">'+q.prompt+'</div>'+
        '<label class="week-exam-label" for="week-exam-answer-'+q.number+'">Mi resultado</label>'+
        '<input class="week-exam-input" id="week-exam-answer-'+q.number+'" type="text" inputmode="text" autocomplete="off" spellcheck="false" maxlength="100" '+
        'data-screen-exam-answer="'+q.number+'" value="'+escapeAttr(String(answers[q.number]||''))+'" placeholder="Escribí tu respuesta"'+(submitted?' disabled':'')+'></li>').join('');
      mount.innerHTML='<div class="week-exam-intro"><h4>'+(open.taskId==='simulacro-m2'?'Segundo simulacro':'Simulacro')+' de Matemática · 16 consignas</h4>'+
        '<p>Leé en pantalla, hacé las cuentas con papel y lapicera, y anotá cada resultado. Tiempo de referencia: 60 minutos.</p>'+
        '<p>Las respuestas correctas y el puntaje no se muestran durante la prueba.</p></div>'+
        '<ol class="week-exam-list">'+items+'</ol>'+
        '<div class="week-exam-footer"><p class="week-exam-save-status" role="status">'+
        (submitted?'Respuestas entregadas para revisión adulta.':answered+' de 16 resultados escritos · guardado automático')+'</p>'+
        (submitted?'':'<button class="primary-button" type="button" data-week-action="submit-screen:'+open.taskId+
        '" data-week-date="'+open.date+'">Entregar respuestas</button>')+'</div>';
    }catch(error){
      console.error('[Simulacro en pantalla]',error);
      if(mount.isConnected)mount.textContent='No se pudieron cargar las consignas. Usá «Ver modelo completo».';
    }
  }
  function handleScreenExamInput(event){
    const input=event.target;
    if(!input?.matches?.('[data-screen-exam-answer]')||!screenExamOpen)return;
    const {pid,date,taskId}=screenExamOpen;
    if(activeMode!==pid||!((date==='2026-11-27'&&taskId==='simulacro-m')||(date==='2026-11-28'&&taskId==='simulacro-m2')))return;
    const n=Number(input.dataset.screenExamAnswer);
    if(!Number.isInteger(n)||n<1||n>16)return;
    const profile=state.profiles[pid];
    profile.weekExamResponses||={};
    profile.weekExamResponses[date]||={};
    const record=profile.weekExamResponses[date][taskId]||{answers:{},reviewed:false};
    if(record.submittedAt)return;
    record.answers||={};
    record.answers[n]=String(input.value||'').slice(0,100);
    record.updatedAt=Date.now();
    profile.weekExamResponses[date][taskId]=record;
    saveState();
    const count=Object.values(record.answers).filter(value=>String(value).trim()).length;
    const label=$('.week-exam-save-status');
    if(label)label.textContent=count+' de 16 resultados escritos · guardado automático';
  }

  // El repaso se muestra solo en el perfil seleccionado: nunca compara A y V.
  function saturdayResponseStore(profile,date,taskId){
    return profile.weekRemedialResponses?.[date]?.[taskId]?.items||{};
  }
  function saturdayIntroRead(profile,date,taskId){
    return Boolean(profile.weekRemedialIntro?.[date]?.[taskId]?.readAt);
  }
  function saturdayIntroPage(profile,date,taskId){
    const raw=Number(profile.weekRemedialIntro?.[date]?.[taskId]?.page);
    const max=(SATURDAY_FEEDBACK[primaryProfileId()]||[]).length-1;
    return Number.isInteger(raw)?Math.min(Math.max(raw,0),Math.max(max,0)):0;
  }
  function renderSaturdayFeedbackCard(pid,confirmed=false,page=0){
    const cards=SATURDAY_FEEDBACK[pid];
    if(!cards?.length)return '';
    const one=(info,index)=>'<section class="week-feedback-card" aria-label="Tarjeta '+(index+1)+' de '+cards.length+'">'+
      '<p class="week-feedback-eyebrow">Tu devolución · Tarjeta '+(index+1)+' de '+cards.length+'</p>'+
      '<h4>'+escapeHtml(info.title)+'</h4>'+
      '<p class="week-feedback-body">'+escapeHtml(info.body)+'</p>'+
      (info.focus?.length?'<ul class="week-feedback-list">'+info.focus.map(item=>'<li>'+escapeHtml(item)+'</li>').join('')+'</ul>':'')+
      (info.closing?'<p class="week-feedback-closing">'+escapeHtml(info.closing)+'</p>':'')+
      '</section>';
    if(confirmed)return '<div class="week-feedback-review">'+cards.map(one).join('')+'</div>';
    const index=Math.min(Math.max(Number(page)||0,0),cards.length-1);
    return '<div class="week-feedback-sequence" aria-label="Leé tus tres tarjetas antes de los desafíos">'+
      one(cards[index],index)+
      '<div class="week-feedback-navigation">'+
      (index>0?'<button class="secondary-button" type="button" data-week-action="feedback-prev" data-week-date="2026-11-28">Tarjeta anterior</button>':'')+
      (index<cards.length-1?
        '<button class="primary-button" type="button" data-week-action="feedback-next" data-week-date="2026-11-28">Leer tarjeta '+(index+2)+'</button>':
        '<div class="week-feedback-finish"><label class="week-remedial-ack week-feedback-ack">'+
        '<input id="week-feedback-read" type="checkbox"> Leí las tres tarjetas y sé qué voy a practicar</label>'+
        '<button class="primary-button" type="button" data-week-action="ack-remedial-intro" data-week-date="2026-11-28" disabled>Empezar mis '+SATURDAY_REMEDIAL[pid].length+' desafíos</button></div>')+
      '</div></div>';
  }
  function renderSaturdayRemedial(profile,task,date,status){
    const pid=primaryProfileId();
    const questions=SATURDAY_REMEDIAL[pid]||[];
    if(task.action!=='remedial:'+pid||date!=='2026-11-28')return '';
    const items=saturdayResponseStore(profile,date,task.id);
    const done=questions.filter(q=>Boolean(items[q.id]?.explanationViewedAt)).length;
    const feedbackRead=saturdayIntroRead(profile,date,task.id);
    // Si ya había respuestas antes de instalar esta versión, se conservan.
    // La tarjeta se presenta antes de continuar, pero nunca reinicia el bloque.
    if(!feedbackRead)return renderSaturdayFeedbackCard(pid,false,saturdayIntroPage(profile,date,task.id));
    const feedbackReview='<details class="week-feedback-revisit"><summary>Volver a leer mi devolución</summary>'+
      renderSaturdayFeedbackCard(pid,true)+'</details>';
    const open=saturdayReviewOpen===pid;
    const toggle='<button class="primary-button" type="button" data-week-action="open-remedial" data-week-date="'+date+'">'+
      (open?'Ocultar repaso':status==='completed'?'Ver explicaciones':status==='active'?'Continuar repaso':'Comenzar los '+questions.length+' desafíos')+
      '</button>';
    if(!open)return feedbackReview+toggle+'<small>Resueltos y explicados: '+done+' de '+questions.length+'. No necesitás repetir lo completado.</small>';
    if(done===questions.length){
      const summary=questions.map(q=>{
        const saved=items[q.id]||{};
        return '<section class="week-remedial-item"><h5>'+escapeHtml(q.title)+'</h5>'+
          '<p>'+escapeHtml(q.prompt)+'</p><p><strong>Tu respuesta:</strong> '+escapeHtml(saved.answerText||'')+'</p>'+
          '<div class="week-remedial-explanation"><strong>Explicación paso a paso</strong><ol>'+
          q.steps.map(s=>'<li>'+escapeHtml(s)+'</li>').join('')+
          '</ol></div></section>';
      }).join('');
      return feedbackReview+toggle+'<div class="week-remedial-panel"><h4>¡Terminaste los '+questions.length+' repasos!</h4>'+
        '<p>Repasaste los procedimientos con calma. No necesitás hacer más ejercicios de este bloque.</p>'+
        '<details><summary>Releer las explicaciones cuando quieras</summary>'+summary+'</details></div>';
    }
    const q=questions.find(q=>!items[q.id]?.explanationViewedAt);
    const current=items[q.id]||{},answered=Boolean(current.answerText);
    return feedbackReview+toggle+'<section class="week-remedial-panel" aria-label="Desafío de repaso">'+
      '<p class="week-remedial-step">Repaso '+(done+1)+' de '+questions.length+'</p>'+
      '<h4>'+escapeHtml(q.title)+'</h4><p class="week-remedial-question">'+escapeHtml(q.prompt)+'</p>'+
      (!answered?
        '<label class="week-remedial-label" for="week-remedial-answer">Mi respuesta</label>'+
        '<input id="week-remedial-answer" class="week-exam-input" type="text" maxlength="160" autocomplete="off" '+
        'placeholder="Anotá tu resultado" aria-describedby="week-remedial-help">'+
        '<p id="week-remedial-help" class="week-remedial-help">Hacé las cuentas en papel. Cuando respondas, aparecerá la explicación.</p>'+
        '<button class="primary-button" type="button" data-week-action="answer-remedial" data-week-date="'+date+'">Responder y ver explicación</button>'
        :'<p><strong>Tu respuesta guardada:</strong> '+escapeHtml(current.answerText)+'</p>'+
        '<div class="week-remedial-explanation" id="week-remedial-explanation" tabindex="-1" aria-label="Explicación obligatoria">'+
        '<h5>Leamos cómo se resuelve, paso a paso</h5><ol>'+
        q.steps.map(s=>'<li>'+escapeHtml(s)+'</li>').join('')+'</ol></div>'+
        '<label class="week-remedial-ack"><input type="checkbox" id="week-remedial-read"> Leí la explicación paso a paso</label>'+
        '<button class="primary-button" type="button" data-week-action="read-remedial" data-week-date="'+date+'" disabled>'+
        (done===questions.length-1?'Terminar el repaso':'Continuar al siguiente desafío')+'</button>')+
      '</section>';
  }
  function handleSaturdayRemedialRead(event){
    const input=event.target;
    if(input?.matches?.('#week-feedback-read')){
      const button=$('[data-week-action="ack-remedial-intro"]');
      if(button)button.disabled=!input.checked;
      return;
    }
    if(!input?.matches?.('#week-remedial-read'))return;
    const button=$('[data-week-action="read-remedial"]');
    if(button)button.disabled=!input.checked;
  }
  function handleSaturdayRemedialAction(action,date,pid,profile){
    if(date!=='2026-11-28'||!['p1','p2'].includes(pid)||!SATURDAY_REMEDIAL[pid])return;
    const taskId='revision-m';
    if(action==='feedback-next'||action==='feedback-prev'){
      if(saturdayIntroRead(profile,date,taskId))return;
      profile.weekRemedialIntro||={};
      profile.weekRemedialIntro[date]||={};
      const record=profile.weekRemedialIntro[date][taskId]||{};
      const page=saturdayIntroPage(profile,date,taskId);
      record.page=Math.min(Math.max(page+(action==='feedback-next'?1:-1),0),SATURDAY_FEEDBACK[pid].length-1);
      record.updatedAt=Date.now();
      profile.weekRemedialIntro[date][taskId]=record;
      saveState();
      renderWeekPlan();
      return;
    }
    if(action==='ack-remedial-intro'){
      const page=saturdayIntroPage(profile,date,taskId);
      if(page!==SATURDAY_FEEDBACK[pid].length-1||!$('#week-feedback-read')?.checked)
        return toast('Leé las tres tarjetas antes de empezar.');
      profile.weekRemedialIntro||={};
      profile.weekRemedialIntro[date]||={};
      const record=profile.weekRemedialIntro[date][taskId]||{};
      if(!record.readAt){
        record.readAt=Date.now();
        record.page=page;
        profile.weekRemedialIntro[date][taskId]=record;
        saveState();
      }
      saturdayReviewOpen=pid;
      renderWeekPlan();
      window.requestAnimationFrame(()=>($('#week-remedial-answer')||$('#week-remedial-explanation'))?.focus());
      return;
    }
    if(!saturdayIntroRead(profile,date,taskId)){
      return toast('Antes de los desafíos, leé tu devolución.');
    }
    if(action==='open-remedial'){
      saturdayReviewOpen=saturdayReviewOpen===pid?null:pid;
      renderWeekPlan();
      return;
    }
    if(saturdayReviewOpen!==pid)return;
    const questions=SATURDAY_REMEDIAL[pid];
    profile.weekRemedialResponses||={};
    profile.weekRemedialResponses[date]||={};
    const record=profile.weekRemedialResponses[date][taskId]||{items:{}};
    record.items||={};
    const q=questions.find(q=>!record.items[q.id]?.explanationViewedAt);
    if(!q)return;
    if(action==='answer-remedial'){
      if(record.items[q.id]?.answerText)return;
      const answer=$('#week-remedial-answer')?.value.trim()||'';
      if(!answer)return toast('Escribí una respuesta para poder ver la explicación.');
      record.items[q.id]={answerText:answer.slice(0,160),answeredAt:Date.now()};
      record.updatedAt=Date.now();
      profile.weekRemedialResponses[date][taskId]=record;
      saveState();
      renderWeekPlan();
      window.requestAnimationFrame(()=>$('#week-remedial-explanation')?.focus());
      return;
    }
    if(action==='read-remedial'){
      if(!record.items[q.id]?.answerText||!$('#week-remedial-read')?.checked)
        return toast('Primero leé la explicación y marcá la casilla.');
      record.items[q.id].explanationViewedAt=Date.now();
      record.updatedAt=Date.now();
      profile.weekRemedialResponses[date][taskId]=record;
      const completed=questions.every(item=>Boolean(record.items[item.id]?.explanationViewedAt));
      if(completed){
        profile.weekLog||={};
        profile.weekLog[date]||={};
        profile.weekLog[date][taskId]={
          at:Date.now(),kind:'repaso_guiado',total:questions.length,
          explanationsRead:questions.length,reviewed:false
        };
      }
      saveState();
      renderWeekPlan();
      renderWeekFamily();
      if(completed)toast('¡Repaso terminado! Leíste todas las explicaciones.');
      else window.requestAnimationFrame(()=>$('#week-remedial-answer')?.focus());
    }
  }

  // Actividad EXTRA opcional y separada de la ya realizada el sábado.
  function saturdayExtraStore(profile,date){
    return profile.weekOptionalPractice?.[date]?.items||{};
  }
  function renderSaturdayExtra(profile,pid,date){
    if(date!=='2026-11-28'||!['p1','p2'].includes(pid))return '';
    const mainTask=weekItems(pid,date).find(task=>task.id==='revision-m');
    if(!mainTask||weekTaskStatus(profile,mainTask,date)!=='completed')return '';
    const questions=SATURDAY_EXTRA[pid]||[],items=saturdayExtraStore(profile,date);
    const done=questions.filter(q=>Boolean(items[q.id]?.explanationViewedAt)).length;
    const finished=done===questions.length;
    const open=saturdayExtraOpen===pid;
    const title=pid==='p1'?'Transferencia: descuentos y cantidades restantes':'Transferencia: decimales y medidas';
    let output='<article class="week-extra-practice" aria-label="Repaso opcional de transferencia">'+
      '<p class="week-remedial-step">Opcional · '+(pid==='p1'?'10–12':'6–8')+' minutos</p>'+
      '<h4>'+escapeHtml(title)+'</h4>'+
      '<p>Ya terminaste el repaso del sábado. Si tenés ganas de seguir un poquito, probá estos '+questions.length+
      ' ejercicios nuevos. No son obligatorios y no modifican lo que ya completaste.</p>'+
      '<p><strong>'+done+' de '+questions.length+'</strong> explicaciones revisadas.</p>'+
      '<button class="secondary-button" type="button" data-week-action="extra-toggle" data-week-date="'+date+'">'+
      (open?'Ocultar actividad':finished?'Releer mi práctica':done?'Continuar práctica opcional':'Empezar práctica opcional')+'</button>';
    if(!open)return output+'</article>';
    if(finished){
      output+='<div class="week-remedial-panel"><h5>¡Terminaste este repaso opcional!</h5>'+
        '<p>Ya practicás estos procedimientos en nuevas situaciones. Es suficiente por hoy.</p>'+
        '<details><summary>Volver a mirar las explicaciones</summary>'+
        questions.map(q=>'<section class="week-remedial-item"><h5>'+escapeHtml(q.title)+'</h5>'+
          '<p>'+escapeHtml(q.prompt)+'</p><p><strong>Tu respuesta:</strong> '+escapeHtml(items[q.id]?.answerText||'')+'</p>'+
          '<ol>'+q.steps.map(t=>'<li>'+escapeHtml(t)+'</li>').join('')+'</ol></section>').join('')+
        '</details></div>';
      return output+'</article>';
    }
    const question=questions.find(q=>!items[q.id]?.explanationViewedAt),entry=items[question.id]||{};
    output+='<section class="week-remedial-panel" aria-label="Nuevo desafío opcional">'+
      '<p class="week-remedial-step">Desafío '+(done+1)+' de '+questions.length+'</p>'+
      '<h5>'+escapeHtml(question.title)+'</h5>'+
      '<p class="week-remedial-question">'+escapeHtml(question.prompt)+'</p>';
    if(!entry.answerText){
      output+='<label class="week-remedial-label" for="week-extra-answer">Mi resultado</label>'+
        '<input class="week-exam-input" id="week-extra-answer" type="text" maxlength="160" autocomplete="off" placeholder="Escribí tu respuesta">'+
        '<p class="week-remedial-help">Pensá cómo resolverlo y después leé la explicación.</p>'+
        '<button class="primary-button" type="button" data-week-action="extra-answer" data-week-date="'+date+'">Responder y ver explicación</button>';
    }else{
      output+='<p><strong>Tu respuesta:</strong> '+escapeHtml(entry.answerText)+'</p>'+
        '<div class="week-remedial-explanation" id="week-extra-explanation" tabindex="-1"><h5>Cómo se resuelve</h5><ol>'+
        question.steps.map(t=>'<li>'+escapeHtml(t)+'</li>').join('')+'</ol></div>'+
        '<label class="week-remedial-ack"><input id="week-extra-read" type="checkbox"> Leí la explicación y comprobé mi respuesta</label>'+
        '<button class="primary-button" type="button" data-week-action="extra-read" data-week-date="'+date+'" disabled>'+
        (done+1===questions.length?'Terminar práctica opcional':'Continuar')+'</button>';
    }
    return output+'</section></article>';
  }
  function handleSaturdayExtraRead(event){
    if(!event.target?.matches?.('#week-extra-read'))return;
    const button=$('[data-week-action="extra-read"]');
    if(button)button.disabled=!event.target.checked;
  }
  function handleSaturdayExtraAction(action,date,pid,profile){
    if(date!=='2026-11-28'||!['p1','p2'].includes(pid))return;
    const mainTask=weekItems(pid,date).find(item=>item.id==='revision-m');
    if(!mainTask||weekTaskStatus(profile,mainTask,date)!=='completed')return;
    if(action==='extra-toggle'){
      saturdayExtraOpen=saturdayExtraOpen===pid?null:pid;
      renderWeekPlan();
      return;
    }
    if(saturdayExtraOpen!==pid)return;
    const questions=SATURDAY_EXTRA[pid]||[];
    profile.weekOptionalPractice||={};
    profile.weekOptionalPractice[date]||={items:{}};
    const store=profile.weekOptionalPractice[date],items=store.items||={};
    const question=questions.find(q=>!items[q.id]?.explanationViewedAt);
    if(!question)return;
    if(action==='extra-answer'){
      if(items[question.id]?.answerText)return;
      const answer=$('#week-extra-answer')?.value.trim()||'';
      if(!answer)return toast('Primero escribí el resultado.');
      items[question.id]={answerText:answer.slice(0,160),answeredAt:Date.now()};
      store.updatedAt=Date.now();
      saveState();renderWeekPlan();
      window.requestAnimationFrame(()=>$('#week-extra-explanation')?.focus());
      return;
    }
    if(action==='extra-read'){
      if(!items[question.id]?.answerText||!$('#week-extra-read')?.checked)
        return toast('Leé la explicación y confirmalo antes de avanzar.');
      items[question.id].explanationViewedAt=Date.now();
      store.updatedAt=Date.now();
      saveState();renderWeekPlan();
      if(questions.every(q=>items[q.id]?.explanationViewedAt))
        toast('¡Terminaste! No hace falta hacer más Matemática hoy.');
      else window.requestAnimationFrame(()=>$('#week-extra-answer')?.focus());
    }
  }

  // Lectura de ejemplos solo después de responder. Las consignas abiertas NO se califican solas.
  function sundayLanguageItems(profile,date,taskId){
    return profile.weekLanguageResponses?.[date]?.[taskId]?.items||{};
  }
  function renderSundayLanguageReview(profile,task,date,status){
    const pid=primaryProfileId(),questions=SUNDAY_LANGUAGE_REVIEW[pid]||[];
    if(task.action!=='language-review:'+pid||date!=='2026-11-29'||task.id!=='revision-l')return '';
    const introCompleted=Boolean(profile.weekLog?.[date]?.['simulacro-l']);
    if(!introCompleted)return '<p class="week-lang-hint">Primero terminá el simulacro de Lengua y registralo como realizado en papel. Después aparecerá este repaso.</p>';
    const items=sundayLanguageItems(profile,date,task.id);
    const done=questions.filter(q=>Boolean(items[q.id]?.modelReadAt)).length;
    const finished=done===questions.length;
    const open=sundayLanguageOpen===pid;
    const toggle='<button class="secondary-button" type="button" data-week-action="language-toggle" data-week-date="'+date+'">'+
      (open?'Ocultar repaso':finished?'Releer mis tres desafíos':done?'Continuar mis desafíos':'Empezar mis tres desafíos')+'</button>';
    let html='<div class="week-lang-review"><p class="week-remedial-step">Después del simulacro · 15–20 minutos</p>'+
      '<p>Son tres consignas cortas para revisar algunos detalles. Primero escribí tu respuesta. Después comparala con un ejemplo y confirmá que lo leíste. No hay notas ni corrección automática.</p>'+
      '<p><strong>'+done+' de '+questions.length+'</strong> ejemplos revisados.</p>'+toggle;
    if(!open)return html+'</div>';
    if(finished){
      html+='<section class="week-remedial-panel"><h5>¡Terminaste tu repaso de Lengua!</h5>'+
        '<p>Ya podés dar por cerrado este bloque. No hace falta repetirlo.</p>'+
        '<details><summary>Releer mis respuestas y ejemplos</summary>'+
        questions.map(q=>'<section class="week-remedial-item"><h5>'+escapeHtml(q.title)+'</h5>'+
          '<p>'+escapeHtml(q.prompt)+'</p><p><strong>Mi respuesta:</strong> '+escapeHtml(items[q.id]?.answerText||'')+'</p>'+
          '<div class="week-remedial-explanation"><strong>Ejemplo para comparar</strong><ol>'+
          q.model.map(step=>'<li>'+escapeHtml(step)+'</li>').join('')+'</ol></div></section>').join('')+
        '</details></section>';
      return html+'</div>';
    }
    const question=questions.find(q=>!items[q.id]?.modelReadAt);
    const answer=items[question.id]||{};
    html+='<section class="week-remedial-panel" aria-label="Desafío de Lengua">'+
      '<p class="week-remedial-step">Desafío '+(done+1)+' de '+questions.length+'</p>'+
      '<h5>'+escapeHtml(question.title)+'</h5>'+
      '<p class="week-remedial-question">'+escapeHtml(question.prompt)+'</p>';
    if(!answer.answerText){
      html+='<label class="week-remedial-label" for="week-lang-answer">Mi respuesta</label>'+
        '<textarea id="week-lang-answer" class="week-lang-answer" rows="4" maxlength="1400" placeholder="Escribí tu respuesta con tus palabras" spellcheck="true"></textarea>'+
        '<button class="primary-button" type="button" data-week-action="language-answer" data-week-date="'+date+'">Guardar y leer un ejemplo</button>';
    }else{
      html+='<p><strong>Mi respuesta guardada:</strong></p><p class="week-lang-saved">'+escapeHtml(answer.answerText)+'</p>'+
        '<div class="week-remedial-explanation" id="week-lang-model" tabindex="-1"><h5>Un ejemplo para comparar</h5><ol>'+
        question.model.map(step=>'<li>'+escapeHtml(step)+'</li>').join('')+'</ol>'+
        '<p>Compará con tu respuesta. Puede haber otras formas correctas de escribirla.</p></div>'+
        '<label class="week-remedial-ack"><input id="week-lang-read" type="checkbox"> Leí el ejemplo y revisé mi respuesta</label>'+
        '<button class="primary-button" type="button" data-week-action="language-read" data-week-date="'+date+'" disabled>'+
        (done===questions.length-1?'Terminar mi repaso':'Ir al próximo desafío')+'</button>';
    }
    return html+'</section></div>';
  }
  function handleSundayLanguageRead(event){
    if(!event.target?.matches?.('#week-lang-read'))return;
    const button=$('[data-week-action="language-read"]');
    if(button)button.disabled=!event.target.checked;
  }
  function handleSundayLanguageAction(action,date,pid,profile){
    if(date!=='2026-11-29'||!['p1','p2'].includes(pid))return;
    const task=weekItems(pid,date).find(t=>t.id==='revision-l');
    if(!task||task.action!=='language-review:'+pid||!profile.weekLog?.[date]?.['simulacro-l'])return;
    if(action==='language-toggle'){
      sundayLanguageOpen=sundayLanguageOpen===pid?null:pid;
      renderWeekPlan();
      return;
    }
    if(sundayLanguageOpen!==pid)return;
    const questions=SUNDAY_LANGUAGE_REVIEW[pid];
    profile.weekLanguageResponses||={};
    profile.weekLanguageResponses[date]||={};
    const record=profile.weekLanguageResponses[date][task.id]||{items:{}};
    record.items||={};
    const current=questions.find(q=>!record.items[q.id]?.modelReadAt);
    if(!current)return;
    if(action==='language-answer'){
      if(record.items[current.id]?.answerText)return;
      const answer=$('#week-lang-answer')?.value.trim()||'';
      if(!answer)return toast('Escribí tu respuesta antes de ver el ejemplo.');
      record.items[current.id]={answerText:answer.slice(0,1400),answeredAt:Date.now()};
      record.updatedAt=Date.now();
      profile.weekLanguageResponses[date][task.id]=record;
      saveState();renderWeekPlan();
      window.requestAnimationFrame(()=>$('#week-lang-model')?.focus());
      return;
    }
    if(action==='language-read'){
      if(!record.items[current.id]?.answerText||!$('#week-lang-read')?.checked)
        return toast('Antes de continuar, leé el ejemplo y marcá la casilla.');
      record.items[current.id].modelReadAt=Date.now();
      record.updatedAt=Date.now();
      profile.weekLanguageResponses[date][task.id]=record;
      if(questions.every(q=>Boolean(record.items[q.id]?.modelReadAt))){
        profile.weekLog||={};
        profile.weekLog[date]||={};
        profile.weekLog[date][task.id]={
          at:Date.now(),kind:'repaso_guiado_lengua',total:questions.length,
          explanationsRead:questions.length,reviewed:false
        };
      }
      saveState();renderWeekPlan();renderWeekFamily();
      if(questions.every(q=>Boolean(record.items[q.id]?.modelReadAt)))
        toast('¡Terminaste! Ya podés descansar y cerrar Lengua por hoy.');
      else window.requestAnimationFrame(()=>$('#week-lang-answer')?.focus());
    }
  }

  function renderMondayTips(profile,task,date){
    const pid=primaryProfileId(),cards=MONDAY_TIPS[pid]||[];
    if(date!=='2026-11-30'||task.id!=='tips-l'||task.action!=='monday-tips:'+pid)return '';
    const record=profile.weekTipProgress?.[date]?.[task.id]||{};
    const completed=Boolean(record.doneAt),page=Math.min(Math.max(Number(record.page)||0,0),cards.length-1);
    const one=(card,index)=>'<section class="week-tip-card" aria-label="Consejo '+(index+1)+' de '+cards.length+'">'+
      '<p class="week-remedial-step">Consejo '+(index+1)+' de '+cards.length+'</p>'+
      '<h5>'+escapeHtml(card.title)+'</h5>'+
      '<p>'+escapeHtml(card.lead)+'</p>'+
      (card.original?'<div class="week-tip-example"><strong>Como lo escribiste</strong><p>'+escapeHtml(card.original)+'</p></div>':'')+
      (card.corrected?'<div class="week-tip-example week-tip-example-good"><strong>Una forma de revisarlo</strong><p>'+escapeHtml(card.corrected)+'</p></div>':'')+
      '<p class="week-tip-explanation">'+escapeHtml(card.explanation)+'</p>'+
      (card.note?'<p class="week-tip-note">'+escapeHtml(card.note)+'</p>':'')+
      '</section>';
    const note=profile.weekNotes?.[date]?.['cierre']||'';
    const previousNote='<details class="week-tip-previous-note"><summary>Mi nota del lunes (opcional)</summary>'+
      '<p>Si querés, podés conservar tus propias palabras de cierre. Tenés espacio para escribir hasta 6.000 caracteres. No es obligatorio.</p>'+
      '<label class="week-write-label" for="week-note-input">Mi nota personal</label>'+
      '<textarea id="week-note-input" rows="8" maxlength="6000" placeholder="Lo que quiero recordar mañana">'+escapeHtml(note)+'</textarea>'+
      '<button class="secondary-button" type="button" data-week-action="save-note:cierre" data-week-date="'+date+'">Guardar nota opcional</button></details>';
    if(completed)return '<section class="week-tips"><h5>¡Terminaste tus consejos!</h5>'+
      '<p>Ya tenés tus herramientas. No hace falta hacer más actividades hoy.</p>'+
      '<details><summary>Volver a leer mis cinco tarjetas</summary><div class="week-tips-all">'+cards.map(one).join('')+'</div></details>'+
      previousNote+'</section>';
    return '<div class="week-tips"><p>Leé a tu ritmo. Son consejos, no una prueba: no hay puntajes ni respuestas que entregar.</p>'+
      one(cards[page],page)+
      '<div class="week-tip-navigation">'+
      (page>0?'<button class="secondary-button" type="button" data-week-action="tips-prev" data-week-date="'+date+'">Consejo anterior</button>':'')+
      '<button class="primary-button" type="button" data-week-action="'+(page===cards.length-1?'tips-finish':'tips-next')+
      '" data-week-date="'+date+'">'+(page===cards.length-1?'Terminar y descansar':'Siguiente consejo')+'</button></div>'+
      (note?previousNote:'')+
      '</div>';
  }
  function handleMondayTipsAction(action,date,pid,profile){
    if(date!=='2026-11-30'||!['p1','p2'].includes(pid))return;
    const task=weekItems(pid,date).find(t=>t.id==='tips-l'&&t.action==='monday-tips:'+pid);
    if(!task)return;
    profile.weekTipProgress||={};
    profile.weekTipProgress[date]||={};
    const record=profile.weekTipProgress[date][task.id]||{page:0};
    if(record.doneAt)return;
    const max=MONDAY_TIPS[pid].length-1;
    const page=Math.min(Math.max(Number(record.page)||0,0),max);
    if(action==='tips-prev'){
      if(page===0)return;
      record.page=page-1;
    }else if(action==='tips-next'){
      if(page===max)return;
      record.page=page+1;
    }else if(action==='tips-finish'){
      if(page!==max)return;
      record.page=page;
      record.doneAt=Date.now();
      profile.weekLog||={};
      profile.weekLog[date]||={};
      profile.weekLog[date][task.id]={at:record.doneAt,kind:'tips_lengua',total:MONDAY_TIPS[pid].length};
    }else return;
    record.updatedAt=Date.now();
    profile.weekTipProgress[date][task.id]=record;
    saveState();renderWeekPlan();renderWeekFamily();
    if(record.doneAt)toast('¡Repaso final terminado! Ahora toca descansar.');
  }

  function renderWeekPlan(){
    const container=$('#week-plan-content'),picker=$('#week-day-select');
    if(!container||!picker)return;
    const date=displayedWeekDate();
    picker.value=date;
    if(!activeMode||activeMode==='together'){
      container.innerHTML='<p>Ingresá a un perfil individual para ver su plan. En modo juntas no mostramos avances personales.</p>';
      return;
    }
    const pid=primaryProfileId(),profile=state.profiles[pid],day=WEEK_PLAN[date][pid];
    let complete=0;
    const cards=day.tasks.map(task=>{
      const status=weekTaskStatus(profile,task,date);
      if(status==='completed')complete++;
      return '<article class="week-task" data-week-status="'+status+'">'+
        '<div class="week-task-heading"><h4>'+escapeHtml(task.label)+'</h4><span class="week-task-state">'+weekStatusLabel(status,task)+'</span></div>'+
        '<p>'+escapeHtml(task.detail)+'</p>'+
        weekActivityAction(profile,task,date,status)+'</article>';
    }).join('');
    container.innerHTML='<div class="week-plan-heading"><h3>'+escapeHtml(day.heading)+'</h3>'+
      '<p>'+escapeHtml(day.intro)+'</p><small>'+complete+' de '+day.tasks.length+' actividades registradas para este día.</small></div>'+
      '<div class="week-task-grid">'+cards+'</div>'+
      (date==='2026-11-28'?renderSaturdayExtra(profile,pid,date):'');
    if(screenExamOpen?.pid===pid&&screenExamOpen.date===date)renderScreenExam();
  }
  function renderWeekFamily(){
    const host=$('#week-family-status');
    if(!host)return;
    if(!activeMode||activeMode==='together'){
      host.innerHTML='<h3>Seguimiento de la semana</h3><p>El avance de cada perfil se consulta de manera individual.</p>';
      return;
    }
    const profile=state.profiles[primaryProfileId()];
    const rows=WEEK_DATES.map((date,i)=>{
      const tasks=weekItems(primaryProfileId(),date);
      const completed=tasks.filter(task=>weekTaskStatus(profile,task,date)==='completed').length;
      return '<li><strong>'+WEEK_LABELS[i]+'</strong> · '+completed+' de '+tasks.length+
        (completed===tasks.length?' actividades registradas':' actividades realizadas')+'</li>';
    }).join('');
    host.innerHTML='<h3>Seguimiento semanal · '+escapeHtml(profile.name)+'</h3>'+
      '<p>Estado de actividades del perfil seleccionado, sin comparaciones ni calificaciones. '+
      (authUser&&supa?'Sincronizado con la cuenta familiar cuando hay conexión.':'Los cambios se conservan localmente hasta que se sincronice la cuenta familiar.')+
      '</p><ul>'+rows+'</ul><small>Las actividades en papel y la narración necesitan revisión adulta.</small>';
  }
  function handleWeekClick(event){
    const button=event.target?.closest?.('[data-week-action]');
    if(!button||button.disabled)return;
    if(!activeMode||activeMode==='together')return toast('Ingresá a un perfil individual.');
    event.preventDefault();
    const action=String(button.dataset.weekAction||''),date=button.dataset.weekDate||displayedWeekDate();
    const pid=primaryProfileId(),profile=state.profiles[pid],parts=action.split(':');
    if(parts[0]==='check')return startCheckChallenges(parts[1],parts[2]);
    if(parts[0]==='final')return startFinalChallenges(parts[1]);
    if(parts[0]==='final-extra')return startFinalChallenges(parts[1],true);
    if(parts[0]==='model')return startModelChallenges(parts[1],parts[2]);
    if(parts[0]==='ortho')return startOrthographyChallenges(parts[1],parts[2]);
    if(['tips-prev','tips-next','tips-finish'].includes(action))
      return handleMondayTipsAction(action,date,pid,profile);
    if(['language-toggle','language-answer','language-read'].includes(action))
      return handleSundayLanguageAction(action,date,pid,profile);
    if(['extra-toggle','extra-answer','extra-read'].includes(action))
      return handleSaturdayExtraAction(action,date,pid,profile);
    if(['feedback-prev','feedback-next','ack-remedial-intro','open-remedial','answer-remedial','read-remedial'].includes(action)){
      return handleSaturdayRemedialAction(action,date,pid,profile);
    }
    if(action==='begin-mock2'&&date==='2026-11-28'){
      if(!weekItems(pid,date).some(t=>t.id==='simulacro-m2'))return;
      if(!$('#week-mock2-ready')?.checked)return toast('Leé primero los consejos para el examen.');
      profile.weekExamIntros||={};
      profile.weekExamIntros[date]||={};
      profile.weekExamIntros[date]['simulacro-m2']||={readAt:Date.now()};
      saveState();
      screenExamOpen={pid,date,taskId:'simulacro-m2'};
      renderWeekPlan();
      return;
    }
    if(parts[0]==='open-screen'&&
      ((parts[1]==='simulacro-m'&&date==='2026-11-27')||
       (parts[1]==='simulacro-m2'&&date==='2026-11-28'))){
      if(parts[1]==='simulacro-m2'&&!profile.weekExamIntros?.[date]?.['simulacro-m2']?.readAt)
        return toast('Leé primero la tarjeta introductoria.');
      if(screenExamOpen?.pid===pid&&screenExamOpen.date===date&&screenExamOpen.taskId===parts[1])screenExamOpen=null;
      else screenExamOpen={pid,date,taskId:parts[1]};
      renderWeekPlan();
      return;
    }
    if(parts[0]==='submit-screen'&&
      ((parts[1]==='simulacro-m'&&date==='2026-11-27')||
       (parts[1]==='simulacro-m2'&&date==='2026-11-28'))){
      if(parts[1]==='simulacro-m2'&&!profile.weekExamIntros?.[date]?.['simulacro-m2']?.readAt)return;
      const record=profile.weekExamResponses?.[date]?.[parts[1]];
      if(!record||record.submittedAt)return;
      const answered=Array.from({length:16},(_,i)=>String(record.answers?.[i+1]||'').trim()).filter(Boolean).length;
      if(!answered)return toast('Escribí al menos una respuesta antes de entregar.');
      if(answered<16&&!window.confirm('Quedan '+(16-answered)+' consignas sin responder. ¿Querés entregar así?'))return;
      record.submittedAt=Date.now();
      record.reviewed=false;
      profile.weekLog||={};
      profile.weekLog[date]||={};
      profile.weekLog[date][parts[1]]={at:Date.now(),kind:'screen_paper',answered,total:16,reviewed:false};
      saveState();
      renderWeekPlan();
      renderWeekFamily();
      toast('Respuestas guardadas para revisión adulta.');
      return;
    }
    if(action==='save-writing'){
      const text=$('#week-writing-input')?.value.trim()||'';
      if(text.length<50)return toast('Escribí al menos unas líneas antes de guardar.');
      profile.weekWriting||={};
      profile.weekWriting[date]={text,at:Date.now(),reviewed:false};
      saveState();renderWeekPlan();renderWeekFamily();toast('Borrador guardado. Falta la revisión adulta.');
      return;
    }
    if(parts[0]==='save-note'){
      const text=$('#week-note-input')?.value.trim()||'';
      if(!text)return toast('Escribí qué necesitás repasar antes de guardar.');
      profile.weekNotes||={};
      profile.weekNotes[date]||={};
      profile.weekNotes[date][parts[1]]=text;
      profile.weekLog||={};profile.weekLog[date]||={};profile.weekLog[date][parts[1]]={at:Date.now(),kind:'note'};
      saveState();renderWeekPlan();renderWeekFamily();toast('Nota guardada.');
      return;
    }
    if(parts[0]==='mark'){
      const taskId=parts[1];
      if(taskId==='simulacro-m2'&&!profile.weekExamIntros?.[date]?.[taskId]?.readAt)return toast('Leé primero la tarjeta introductoria.');
      if(!weekItems(pid,date).some(t=>t.id===taskId&&t.action.startsWith('paper:')))return;
      profile.weekLog||={};profile.weekLog[date]||={};
      profile.weekLog[date][taskId]={at:Date.now(),kind:'self_report',reviewed:false};
      saveState();renderWeekPlan();renderWeekFamily();
      toast('Registrado como realizado en papel. Queda pendiente la corrección.');
    }
  }


  // Seis bloques selectivos (34 consignas): 7+7+4 para A y 7+4+5 para V.
  // No sustituyen ni reescriben evidencias anteriores. El razonamiento y la
  // reescritura quedan en el perfil con estado pendiente de revisión adulta:
  // no se convierten automáticamente en dominio ni afectan el mastery.
  const FINAL_BLOCKS={
    A1:{profile:'p1',area:'matematica',length:7,date:'2026-11-25'},
    A2:{profile:'p1',area:'matematica',length:7,date:'2026-11-26',main:[4,5,2,3,1],extra:[6,7]},
    V1:{profile:'p2',area:'matematica',length:7,date:'2026-11-25'},
    V2:{profile:'p2',area:'matematica',length:4,date:'2026-11-26',main:[3,2],extra:[4,1]},
    L1A:{profile:'p1',area:'lengua',length:4,date:'2026-11-26',main:[1,2,3],extra:[4]},
    L1V:{profile:'p2',area:'lengua',length:5,date:'2026-11-26',main:[1,4,2],extra:[3,5]}
  };
  function finalSelectionIds(block,extra=false){
    const setting=FINAL_BLOCKS[block];
    if(!setting)return [];
    const numbers=extra?(setting.extra||[]):(setting.main||Array.from({length:setting.length},(_,i)=>i+1));
    return numbers.map(n=>'FA26-'+block+'-'+String(n).padStart(2,'0'));
  }
  function finalBlockStatus(profile,block,extra=false){
    const setting=FINAL_BLOCKS[block];
    if(!profile||!setting)return 'locked';
    const records=profile.finalResponses||{};
    const ids=finalSelectionIds(block,extra);
    if(!ids.length)return 'locked';
    if(ids.every(id=>records[id]))return 'completed';
    if(ids.some(id=>records[id]))return 'active';
    return 'pending';
  }
  function startFinalChallenges(block,extra=false){
    const setting=FINAL_BLOCKS[block],selectedIds=finalSelectionIds(block,extra);
    if(!setting||!selectedIds.length)return;
    if(!activeMode||activeMode==='together')return toast('Elegí un perfil individual.');
    if(setting.profile!==activeMode)return toast('Este desafío corresponde al otro perfil.');
    if(session)return toast('Primero terminá el entrenamiento abierto.');
    const engine=window.IngresoFractionChallenges;
    if(!engine)return toast('Recargá la página para abrir el desafío avanzado.');
    const pid=primaryProfileId(),profile=state.profiles[pid];
    if(extra&&finalBlockStatus(profile,block)!=='completed')return toast('Primero hacé la práctica principal. Lo adicional puede esperar.');
    if(finalBlockStatus(profile,block,extra)==='completed')return toast('Ya realizaste esta práctica. No hace falta repetirla.');
    const prior=Object.entries(profile.finalResponses||{})
      .filter(([id,value])=>selectedIds.includes(id)&&value&&['autonoma','ayuda','revisar'].includes(value.status))
      .map(([id,value])=>({id,round:'A',status:value.status}));
    engine.open({
      finalBlock:block,finalExtra:extra,round:'A',prior,
      onResult:result=>{
        if(activeMode!==pid||result.finalBlock!==block||!selectedIds.includes(result.id))return;
        recordFinalAttempt(pid,block,result);
      },
      onComplete:({finalBlock:doneBlock,results})=>{
        const current=state.profiles[pid];
        if(activeMode!==pid||!current||doneBlock!==block||results.length!==selectedIds.length)return;
        const historyType=extra?'desafios_finales_opcionales':'desafios_finales';
        if((current.history||[]).some(row=>row.type===historyType&&row.blockId===block))return;
        if(results.some(row=>!selectedIds.includes(row.id)||!current.finalResponses?.[row.id]))return;
        const autonomous=results.filter(row=>row.status==='autonoma').length;
        const helped=results.filter(row=>row.status==='ayuda').length;
        current.sessions=(current.sessions||0)+1;
        current.history=[...(current.history||[]),{
          at:Date.now(),type:historyType,area:setting.area,school:'monserrat',
          blockId:block,roundId:'A',total:selectedIds.length,autonomous,withHelp:helped,
          pendingAdultReview:selectedIds.length,score:null,
          note:'Respuestas numéricas verificadas cuando corresponda; texto y procedimientos pendientes de revisión adulta.'
        }];
        saveState();renderAll();
      }
    }).catch(error=>{console.error('[Bloques finales]',error);toast('No se pudo abrir este bloque.');});
  }
  function recordFinalAttempt(pid,block,result){
    const setting=FINAL_BLOCKS[block];
    const match=/^FA26-(A1|A2|V1|V2|L1A|L1V)-(0[1-9])$/.exec(result?.id||'');
    if(!setting||!match||match[1]!==block||pid!==setting.profile||
       Number(match[2])>setting.length||result.finalBlock!==block||
       !['autonoma','ayuda','revisar'].includes(result.status))return;
    const profile=state.profiles[pid];
    if(!profile)return;
    profile.finalResponses||={};
    if(profile.finalResponses[result.id])return;
    profile.finalResponses[result.id]={
      at:Date.now(),status:result.status,skillId:String(result.skill||''),
      answerText:String(result.answerText||'').slice(0,2200),
      reasoningText:String(result.reasoningText||'').slice(0,600),
      rubric:Array.isArray(result.rubric)?result.rubric.slice(0,8).map(s=>String(s).slice(0,200)):[],
      pendingAdultReview:true,
      numericCorrect:setting.area==='matematica'?result.status!=='revisar':null,
      firstAttemptCorrect:result.firstAttemptCorrect===true,
      durationMs:Math.max(0,Number(result.durationMs)||0)
    };
    saveState();renderWeekPlan();renderWeekFamily();renderFinalFamily();
  }
  function renderFinalFamily(){
    const host=$('#final-family-work');
    if(!host)return;
    if(!activeMode||activeMode==='together'){
      host.innerHTML='<h3>Procedimientos y textos por revisar</h3><p>Seleccioná un perfil individual para consultar sus respuestas.</p>';return;
    }
    const profile=state.profiles[primaryProfileId()];
    const entries=Object.entries(profile?.finalResponses||{}).filter(([id])=>/^FA26-(A1|A2|V1|V2|L1A|L1V)-0[1-9]$/.test(id));
    if(!entries.length){
      host.innerHTML='<h3>Procedimientos y textos por revisar</h3><p>Todavía no hay respuestas de los seis bloques avanzados.</p>';return;
    }
    const rows=entries.map(([id,value])=>
      '<details><summary>'+escapeHtml(id)+' · pendiente de revisión adulta</summary>'+
      (value.answerText?'<p><strong>Respuesta:</strong> '+escapeHtml(value.answerText)+'</p>':'')+
      (value.reasoningText?'<p><strong>Procedimiento:</strong> '+escapeHtml(value.reasoningText)+'</p>':'')+
      (value.rubric?.length?'<p><strong>Criterios de revisión:</strong></p><ul>'+
        value.rubric.map(x=>'<li>'+escapeHtml(x)+'</li>').join('')+'</ul>':'')+
      '<small>Esta actividad no recibió una calificación automática de escritura.</small></details>'
    ).join('');
    host.innerHTML='<h3>Procedimientos y textos por revisar · '+escapeHtml(profile.name)+'</h3>'+
      '<p>'+entries.length+' respuestas guardadas. Revisá la elección del procedimiento, las tildes y la coherencia de las correcciones.</p>'+rows;
  }

  function startRecommended() {
    const ids = activeProfileIds();
    if (ids.some(id => !hasCompletedDiagnostic(id))) startSession({ type: 'diagnostico', area: 'all', origin: 'recomendacion' });
    else startSession({ type: 'practica', area: recommendedArea || 'all', origin: 'recomendacion' });
  }

  function startSession({ type, area, school = null, skillId = null, origin = 'manual' }) {
    if (!exercises.length) return toast('Todavía se están cargando los ejercicios.');
    if (type === 'diagnostico' && activeMode === 'together') {
      toast('El diagnóstico es individual. Hacelo desde cada perfil para que el mapa de fortalezas sea preciso.');
      return;
    }
    const pool = buildSessionPool(type, area, school, skillId, origin);
    if (!pool.length) return toast('No quedan consignas nuevas para esta selección en los últimos 7 días. Probá otra materia o retomá más adelante.');
    session = {
      type, area, school, skillId, origin, items: pool, index: 0, correct: 0, answers: [], hintUsed: false,
      checked: false, finished: false, jointTurn: 0, selfcheckOpen: false,
      diagnosticExtensions: 0, diagnosticMaxExtensions: 6, startedAt: Date.now(), currentStartedAt: Date.now()
    };
    $('#exercise-dialog').showModal();
    renderExercise();
  }

  function exerciseFingerprint(e) {
    const normalize = value => String(value ?? '').toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').replace(/[^a-z0-9 ]/g, '').trim();
    const options = Array.isArray(e?.opciones) ? [...e.opciones].map(normalize).sort().join('|') : '';
    return [e?.area, e?.habilidad, normalize(e?.consigna), options, normalize(e?.respuesta)].join('::');
  }

  function dedupeExercises(list) {
    const seen = new Set();
    return list.filter(e => {
      const fingerprint = exerciseFingerprint(e);
      if (!fingerprint || seen.has(fingerprint)) return false;
      seen.add(fingerprint);
      return true;
    });
  }

  function usedExerciseFingerprintsRecently(ids) {
    const usedIds = usedExerciseIdsRecently(ids);
    return new Set(exercises.filter(e => usedIds.has(e.id)).map(exerciseFingerprint));
  }

  function buildSessionPool(type, area, school, skillId = null, origin = 'manual') {
    let pool = exercises.filter(e => area === 'all' || e.area === area);
    if (skillId) pool = pool.filter(e => e.habilidad === skillId);
    pool = pool.filter(e => e.colegios.includes('comun') || e.colegios.includes('belgrano'));
    pool = dedupeExercises(pool);
    const usedRecently = usedExerciseIdsRecently(activeProfileIds());
    const fingerprintsRecently = usedExerciseFingerprintsRecently(activeProfileIds());
    pool = pool.filter(e => !usedRecently.has(e.id) && !fingerprintsRecently.has(exerciseFingerprint(e)));
    if (type === 'diagnostico') return buildAdaptiveDiagnostic(pool);
    if (type === 'simulacro') return buildSimulationPool(pool, school, area);
    return buildAdaptivePractice(pool, skillId ? (origin === 'video' ? 2 : 3) : 8);
  }

  function buildAdaptiveDiagnostic(pool) {
    const selected = [];
    const usedExerciseIds = new Set();
    ['matematica', 'lengua'].forEach(area => {
      const usedSkillIds = new Set();
      const usedGroups = new Set();
      const common = pickDiagnosticSkills(area, 'comun', 5, pool, usedSkillIds, usedGroups);
      const belgrano = pickDiagnosticSkills(area, 'belgrano', 1, pool, usedSkillIds, usedGroups);
      const monserrat = pickDiagnosticSkills(area, 'monserrat', 1, pool, usedSkillIds, usedGroups);
      [...common, ...belgrano, ...monserrat].forEach(skillId => {
        const exercise = chooseExerciseForSkill(skillId, 2.5, pool, usedExerciseIds);
        if (exercise) { selected.push(exercise); usedExerciseIds.add(exercise.id); }
      });
    });
    return shuffle(selected);
  }

  function pickDiagnosticSkills(area, tag, count, pool, usedSkillIds, usedGroups) {
    const pid = primaryProfileId();
    const candidates = skills
      .filter(skill => skill.area === area && skill.colegios.includes(tag) && !usedSkillIds.has(skill.id))
      .filter(skill => pool.some(e => e.habilidad === skill.id && e.tipo !== 'selfcheck'))
      .map(skill => ({ skill, progress: state.profiles[pid]?.progress?.[skill.id] || null }))
      .sort((a, b) => {
        const aUnseen = a.progress?.attempts ? 0 : 1;
        const bUnseen = b.progress?.attempts ? 0 : 1;
        return (bUnseen - aUnseen) || ((b.skill.prioridad || 0) - (a.skill.prioridad || 0)) || a.skill.id.localeCompare(b.skill.id);
      });
    const picked = [];
    for (const row of candidates) {
      if (picked.length >= count) break;
      if (usedGroups.has(row.skill.grupo)) continue;
      picked.push(row.skill.id); usedSkillIds.add(row.skill.id); usedGroups.add(row.skill.grupo);
    }
    for (const row of candidates) {
      if (picked.length >= count) break;
      if (usedSkillIds.has(row.skill.id)) continue;
      picked.push(row.skill.id); usedSkillIds.add(row.skill.id);
    }
    return picked;
  }

  function chooseExerciseForSkill(skillId, targetDifficulty, pool, usedExerciseIds = new Set()) {
    const candidates = pool
      .filter(e => e.habilidad === skillId && e.tipo !== 'selfcheck' && !usedExerciseIds.has(e.id))
      .map(e => ({ e, distance: Math.abs((e.dificultad || 2) - targetDifficulty), rnd: Math.random() * .2 }))
      .sort((a, b) => (a.distance + a.rnd) - (b.distance + b.rnd));
    return candidates[0]?.e || null;
  }

  function buildAdaptivePractice(pool, count) {
    const ids = activeProfileIds();
    const candidatePool = pool.filter(e => e.tipo !== 'selfcheck' || e.area === 'lengua');
    const rows = candidatePool.map(e => {
      const agg = aggregateSkill(ids, e.habilidad);
      const analysis = agg.pedagogy;
      const category = analysis?.state || 'sin_evidencia';
      return { e, agg, analysis, category, score: practiceScore(e, agg, analysis) };
    });

    const selected = [];
    // Primero comprobaciones pendientes: permiten reconocer aprendizaje reciente
    // sin dejar el contenido anclado a errores históricos.
    takePracticeRows(rows.filter(row => row.analysis?.needsVerification), Math.min(2, count), selected);
    takePracticeRows(rows.filter(row => ['explorando', 'en_desarrollo'].includes(row.category)), Math.max(0, count - selected.length - 2), selected);
    takePracticeRows(rows.filter(row => row.category === 'consistente' && row.analysis?.nextReviewAt && Date.now() >= row.analysis.nextReviewAt), 1, selected);
    takePracticeRows(rows.filter(row => row.category === 'consolidado' && row.analysis?.nextReviewAt && Date.now() >= row.analysis.nextReviewAt), 1, selected);
    if (selected.length < count) takePracticeRows(rows, count - selected.length, selected, false);
    return shuffle(selected.slice(0, count));
  }

  function practiceScore(e, agg, analysis) {
    const skill = skillsById.get(e.habilidad);
    const target = preferredDifficulty(agg);
    const priority = skill?.prioridad || 3;
    const distancePenalty = Math.abs((e.dificultad || 2) - target) * 7;
    const stateBonus = {
      sin_evidencia: 5,
      explorando: 8,
      en_desarrollo: 11,
      consistente: 3,
      consolidado: 1
    }[analysis?.state || 'sin_evidencia'];
    const trendBonus = analysis?.trend === 'revisar' ? 4 : analysis?.trend === 'mejorando' ? 5 : 0;
    const verificationBonus = analysis?.needsVerification ? 12 : 0;
    const dueBonus = analysis?.nextReviewAt && Date.now() >= analysis.nextReviewAt ? 9 : 0;
    const noveltyBonus = agg.attempts === 0 ? 5 : 0;
    return priority * 3 + stateBonus + trendBonus + verificationBonus + dueBonus + noveltyBonus - distancePenalty + Math.random() * 3;
  }

  function preferredDifficulty(agg) {
    return clamp(Number(agg?.pedagogy?.preferredDifficulty || 2), 1, 4);
  }

  function takePracticeRows(rows, count, selected, preferUniqueSkill = true) {
    if (count <= 0) return;
    const selectedIds = new Set(selected.map(e => e.id));
    const selectedSkills = new Set(selected.map(e => e.habilidad));
    const ordered = [...rows].sort((a, b) => b.score - a.score);
    let remaining = count;
    for (const row of ordered) {
      if (!remaining) break;
      if (selectedIds.has(row.e.id)) continue;
      if (preferUniqueSkill && selectedSkills.has(row.e.habilidad)) continue;
      selected.push(row.e); selectedIds.add(row.e.id); selectedSkills.add(row.e.habilidad); remaining -= 1;
    }
    if (remaining && preferUniqueSkill) takePracticeRows(ordered, remaining, selected, false);
  }

  function buildSimulationPool(pool, school, area) {
    const objective = pool.filter(e => e.tipo !== 'selfcheck');
    const selected = [];
    const blueprints = simulationBlueprint(school, area);
    blueprints.forEach(block => takeSimulationBlock(objective, block.groups, block.count, selected));
    const target = blueprints.reduce((sum, block) => sum + block.count, 0);
    if (selected.length < target) takeSimulationBlock(objective, null, target - selected.length, selected);
    if (school === 'monserrat' && area === 'lengua') {
      const writing = shuffle(pool.filter(e => e.tipo === 'selfcheck' && e.habilidad === 'LEN-PROD'))[0];
      if (writing) selected.push(writing);
    }
    return selected;
  }

  function simulationBlueprint(school, area) {
    if (school === 'belgrano' && area === 'matematica') return [
      { groups: ['Números naturales', 'Divisibilidad'], count: 4 },
      { groups: ['Fracciones', 'Decimales'], count: 4 },
      { groups: ['Magnitudes', 'Geometría', 'Problemas'], count: 4 }
    ];
    if (school === 'monserrat' && area === 'matematica') return [
      { groups: ['Números naturales', 'Numeración', 'Patrones', 'Datos'], count: 3 },
      { groups: ['Divisibilidad', 'Fracciones', 'Decimales'], count: 3 },
      { groups: ['Magnitudes', 'Geometría', 'Problemas'], count: 4 }
    ];
    if (school === 'belgrano' && area === 'lengua') return [
      { groups: ['Comprensión', 'Texto y discurso', 'Comunicación', 'Cohesión', 'Semántica'], count: 5 },
      { groups: ['Narración', 'Literatura', 'Gramática', 'Sintaxis'], count: 4 },
      { groups: ['Ortografía', 'Puntuación'], count: 3 }
    ];
    if (school === 'monserrat' && area === 'lengua') return [
      { groups: ['Comprensión', 'Texto y discurso', 'Cohesión', 'Semántica', 'Narración', 'Literatura'], count: 4 },
      { groups: ['Gramática', 'Sintaxis'], count: 2 },
      { groups: ['Ortografía', 'Puntuación'], count: 4 }
    ];
    return [{ groups: null, count: 8 }];
  }

  function takeSimulationBlock(pool, groups, count, selected) {
    const selectedIds = new Set(selected.map(e => e.id));
    const selectedSkills = new Set(selected.map(e => e.habilidad));
    const candidates = pool
      .filter(e => !selectedIds.has(e.id))
      .filter(e => !groups || groups.includes(skillsById.get(e.habilidad)?.grupo))
      .map(e => ({ e, score: (e.dificultad || 2) * 2 + (skillsById.get(e.habilidad)?.prioridad || 3) + Math.random() * 5 }))
      .sort((a, b) => b.score - a.score);
    let remaining = count;
    for (const row of candidates) {
      if (!remaining) break;
      if (selectedSkills.has(row.e.habilidad)) continue;
      selected.push(row.e); selectedIds.add(row.e.id); selectedSkills.add(row.e.habilidad); remaining -= 1;
    }
    for (const row of candidates) {
      if (!remaining) break;
      if (selectedIds.has(row.e.id)) continue;
      selected.push(row.e); selectedIds.add(row.e.id); remaining -= 1;
    }
  }

  function maybeExtendDiagnostic(e, correct) {
    if (session?.type !== 'diagnostico' || session.diagnosticExtensions >= session.diagnosticMaxExtensions) return false;
    const used = new Set(session.items.map(item => item.id));
    const usedFingerprints = new Set(session.items.map(exerciseFingerprint));
    const usedRecently = usedExerciseIdsRecently(activeProfileIds());
    const fingerprintsRecently = usedExerciseFingerprintsRecently(activeProfileIds());
    const direction = correct ? 1 : -1;
    const candidates = exercises
      .filter(item => item.habilidad === e.habilidad && item.tipo !== 'selfcheck' && !used.has(item.id) && !usedFingerprints.has(exerciseFingerprint(item)) && !usedRecently.has(item.id) && !fingerprintsRecently.has(exerciseFingerprint(item)))
      .filter(item => direction > 0 ? item.dificultad > e.dificultad : item.dificultad < e.dificultad)
      .sort((a, b) => Math.abs(a.dificultad - (e.dificultad + direction)) - Math.abs(b.dificultad - (e.dificultad + direction)));
    const next = candidates[0];
    if (!next) return false;
    session.items.push(next);
    session.diagnosticExtensions += 1;
    return true;
  }

  function currentExercise() { return session?.items[session.index]; }

  function renderExercise() {
    const e = currentExercise();
    if (!e) return finishSession();
    session.hintUsed = false; session.checked = false; session.selfcheckOpen = false; session.currentStartedAt = Date.now();
    $('#exercise-mode').textContent = session.type === 'diagnostico' ? 'Diagnóstico adaptativo' : session.type === 'simulacro' ? 'Simulacro' : 'Práctica adaptativa';
    $('#exercise-progress').textContent = `${session.index + 1} de ${session.items.length}`;
    $('#exercise-progress-bar').style.width = `${(session.index / session.items.length) * 100}%`;
    $('#exercise-tags').innerHTML = exerciseTags(e);
    $('#exercise-paper').hidden = !e.papel;
    $('#exercise-text').hidden = !e.texto;
    $('#exercise-text').textContent = e.texto || '';
    $('#exercise-prompt').textContent = e.consigna;
    $('#exercise-feedback').hidden = true; $('#exercise-feedback').className = 'feedback'; $('#exercise-feedback').innerHTML = '';
    $('#exercise-selfcheck').hidden = true; $('#exercise-selfcheck').innerHTML = '';
    $('#hint-button').hidden = session.type !== 'practica';
    $('#check-answer').hidden = false; $('#check-answer').textContent = 'Comprobar';
    $('#next-exercise').hidden = true; $('#next-exercise').textContent = 'Siguiente';
    if (activeMode === 'together') {
      const pid = currentResponderId();
      $('#turn-banner').hidden = false; $('#turn-banner').textContent = `Turno de ${state.profiles[pid].name}`;
    } else $('#turn-banner').hidden = true;
    const answerBox = $('#exercise-answer');
    answerBox.hidden = false;
    if (e.tipo === 'choice') {
      answerBox.innerHTML = `<div class="choice-list">${e.opciones.map(o => `<label class="choice-option"><input type="radio" name="exercise-choice" value="${escapeAttr(o)}"><span>${escapeHtml(o)}</span></label>`).join('')}</div>`;
    } else if (e.tipo === 'input') {
      answerBox.innerHTML = '<input class="answer-input" id="answer-input" autocomplete="off" inputmode="text" placeholder="Escribí tu respuesta">';
      setTimeout(() => $('#answer-input')?.focus(), 80);
    } else {
      answerBox.innerHTML = '<p>Cuando termines en el cuaderno, tocá <strong>Comprobar</strong> para abrir la lista de revisión.</p>';
    }
    document.dispatchEvent(new CustomEvent('ingreso:exercise-visible', { detail: {
      dialogId: 'exercise-dialog',
      profileId: currentResponderId(),
      sessionType: session.type,
      school: session.school,
      exercise: {
        id: e.id, habilidad: e.habilidad, area: e.area, tipo: e.tipo,
        consigna: e.consigna, texto: e.texto, opciones: e.opciones,
        respuesta: e.respuesta, explicacion: e.explicacion
      }
    } }));
  }

  function exerciseTags(e) {
    const skill = skillsById.get(e.habilidad);
    const school = e.colegios.includes('comun') ? 'Común a ambos' : e.colegios.map(capitalize).join(' · ');
    const level = ['Descubrir', 'Practicar', 'Desafiarme', 'Modo ingreso'][clamp((e.dificultad || 1) - 1, 0, 3)];
    return `<span class="exercise-tag">${e.area === 'matematica' ? 'Matemática' : 'Lengua'}</span><span class="exercise-tag">${school}</span><span class="exercise-tag">${level}</span>${skill ? `<span class="exercise-tag">${escapeHtml(skill.nombre)}</span>` : ''}`;
  }

  function showHint() {
    const e = currentExercise();
    if (!e || session.checked) return;
    session.hintUsed = true;
    const box = $('#exercise-feedback');
    box.hidden = false; box.className = 'feedback hint';
    box.innerHTML = `<strong>Pista</strong>${escapeHtml(e.pista || 'Volvé a leer la consigna y revisá el procedimiento.')}`;
  }

  function checkCurrentAnswer() {
    if (!session || session.checked) return;
    const e = currentExercise();
    if (e.tipo === 'selfcheck') {
      if (!session.selfcheckOpen) return openSelfCheck(e);
      return saveSelfCheck(e);
    }
    const answer = readAnswer(e);
    if (answer === null || answer === '') return toast('Elegí o escribí una respuesta antes de continuar.');
    const correct = isCorrect(e, answer);
    const profileId = currentResponderId();
    session.checked = true; session.correct += correct ? 1 : 0;
    recordAttempt(e, correct, 1, profileId);
    session.answers.push({ id: e.id, correct, answer, profileId });
    const extended = maybeExtendDiagnostic(e, correct);
    const feedback = $('#exercise-feedback');
    feedback.hidden = false;
    if (session.type === 'practica') {
      feedback.className = `feedback ${correct ? 'ok' : 'bad'}`;
      feedback.innerHTML = correct ? `<strong>¡Bien!</strong>${escapeHtml(e.explicacion)}` : `<strong>Revisemos.</strong>La respuesta esperada es <b>${escapeHtml(String(e.respuesta))}</b>. ${escapeHtml(e.explicacion)}`;
    } else if (session.type === 'diagnostico') {
      feedback.className = 'feedback hint';
      feedback.innerHTML = extended ? '<strong>Respuesta registrada.</strong>El diagnóstico ajustó la dificultad de esta habilidad. La corrección aparece al final.' : '<strong>Respuesta registrada.</strong>La corrección aparece al final.';
    } else {
      feedback.className = 'feedback hint'; feedback.innerHTML = '<strong>Respuesta registrada.</strong>La corrección completa aparece al terminar.';
    }
    lockCurrentInputs();
    $('#check-answer').hidden = true; $('#hint-button').hidden = true; $('#next-exercise').hidden = false;
    $('#exercise-progress').textContent = `${session.index + 1} de ${session.items.length}`;
  }

  function openSelfCheck(e) {
    session.selfcheckOpen = true;
    const box = $('#exercise-selfcheck');
    box.hidden = false;
    box.innerHTML = `<p><strong>Revisá tu producción antes de continuar:</strong></p>${e.criterios.map((c,i) => `<label><input type="checkbox" value="${i}"><span>${escapeHtml(c)}</span></label>`).join('')}`;
    $('#exercise-answer').hidden = true; $('#check-answer').textContent = 'Guardar revisión';
  }

  function saveSelfCheck(e) {
    const checked = $$('#exercise-selfcheck input:checked').length;
    if (!checked) return toast('Marcá los criterios que cumpliste después de revisar el texto.');
    const correct = checked >= Math.ceil(e.criterios.length * .7);
    const profileId = currentResponderId();
    session.checked = true; session.correct += correct ? 1 : 0;
    recordAttempt(e, correct, .65, profileId);
    session.answers.push({ id: e.id, correct, selfChecked: checked, profileId });
    $('#exercise-feedback').hidden = false; $('#exercise-feedback').className = 'feedback hint';
    $('#exercise-feedback').innerHTML = `<strong>Revisión guardada.</strong>Marcaste ${checked} de ${e.criterios.length} criterios. Conservá la producción para revisarla nuevamente más adelante.${e.respuestaEjemplo ? `<details class="production-example"><summary>Ver un ejemplo posible</summary><p>${escapeHtml(e.respuestaEjemplo)}</p><p>${escapeHtml(e.explicacion || '')}</p></details>` : ''}`;
    $('#check-answer').hidden = true; $('#hint-button').hidden = true; $('#next-exercise').hidden = false;
  }

  function readAnswer(e) {
    if (e.tipo === 'choice') return $('input[name="exercise-choice"]:checked')?.value ?? null;
    if (e.tipo === 'input') return $('#answer-input')?.value.trim() ?? '';
    return null;
  }

  function isCorrect(e, answer) {
    if(e.tipo==='choice')return Array.isArray(e.opciones)&&e.opciones.includes(answer)&&[e.respuesta,...(e.alternativas||[])].includes(answer);
    const checked = window.IngresoAnswers?.check(e, answer);
    if (typeof checked === 'boolean') return checked;
    const accepted = [e.respuesta, ...(e.alternativas || [])].map(normalizeAnswer);
    return accepted.includes(normalizeAnswer(answer));
  }

  function normalizeAnswer(v) { return String(v ?? '').trim().toLocaleLowerCase('es').replace(/\s+/g,'').replace(/^\$/,''); }
  function lockCurrentInputs() { $$('#exercise-answer input').forEach(i => i.disabled = true); }

  function nextExercise() {
    if (!session) return;
    if (session.finished) { closeExercise(false); navigate('progreso'); return; }
    if (!session.checked) return;
    session.index += 1;
    if (activeMode === 'together') session.jointTurn += 1;
    if (session.index >= session.items.length) finishSession(); else renderExercise();
  }

  function finishSession() {
    if (!session) return;
    activeProfileIds().forEach(id => {
      const ownAnswers = session.answers.filter(a => a.profileId === id);
      const ownScore = ownAnswers.filter(a => a.correct).length;
      const ownTotal = ownAnswers.length;
      state.profiles[id].sessions = (state.profiles[id].sessions || 0) + 1;
      state.profiles[id].history = [...(state.profiles[id].history || []), {
        at: Date.now(), type: session.type, area: session.area, school: session.school,
        score: ownScore, total: ownTotal,
        durationSeconds: Math.max(1, Math.round((Date.now() - session.startedAt) / 1000)),
        adaptiveExtensions: session.type === 'diagnostico' ? session.diagnosticExtensions : 0
      }];
    });
    saveState();
    session.finished = true;
    $('#exercise-progress-bar').style.width = '100%';
    $('#exercise-tags').innerHTML = ''; $('#exercise-paper').hidden = true; $('#exercise-text').hidden = true;
    $('#exercise-prompt').textContent = session.type === 'diagnostico' ? 'Diagnóstico adaptativo completado' : session.type === 'simulacro' ? 'Simulacro completado' : '¡Sesión completada!';
    $('#exercise-answer').hidden = false; $('#exercise-answer').innerHTML = sessionSummaryHtml();
    $('#exercise-feedback').hidden = true; $('#exercise-selfcheck').hidden = true; $('#hint-button').hidden = true; $('#check-answer').hidden = true;
    $('#next-exercise').hidden = false; $('#next-exercise').textContent = 'Ver mi avance';
    document.dispatchEvent(new CustomEvent('ingreso:exercise-hidden', { detail: { dialogId: 'exercise-dialog' } }));
    renderAll();
    window.setTimeout(() => openSaveReminder('session'), 350);
  }

  function saveReminderCopy(reason) {
    if (reason === 'return') return {
      title: '¿Seguimos desde donde quedaste?',
      text: 'Mientras estabas fuera, tu avance quedó guardado en este dispositivo. Tocá Guardar avance para enviarlo también a la cuenta familiar.'
    };
    return {
      title: 'Antes de seguir con otra cosa…',
      text: 'Terminaste este conjunto de ejercicios. Tu avance ya quedó guardado en este dispositivo. Tocá Guardar avance para enviarlo también a la cuenta familiar.'
    };
  }

  function openSaveReminder(reason = 'session') {
    const dialog = $('#save-reminder-dialog');
    if (!dialog || dialog.open) return;
    const copy = saveReminderCopy(reason);
    $('#save-reminder-title').textContent = copy.title;
    $('#save-reminder-copy').textContent = copy.text;
    $('#save-reminder-status').textContent = authUser && supa && navigator.onLine
      ? 'Listo para sincronizar con la cuenta familiar.'
      : 'El avance queda seguro en este dispositivo.';
    $('#save-progress-now').hidden = false;
    $('#save-reminder-later').textContent = 'Seguir después';
    dialog.showModal();
  }

  function closeSaveReminder() {
    const dialog = $('#save-reminder-dialog');
    if (dialog?.open) dialog.close();
  }

  async function saveProgressNow() {
    saveState({ sync: false });
    const status = $('#save-reminder-status');
    const button = $('#save-progress-now');
    if (!authUser || !supa) {
      status.textContent = 'Listo: el avance quedó guardado en este dispositivo.';
      button.hidden = true;
      $('#save-reminder-later').textContent = 'Entendido';
      return;
    }
    if (!navigator.onLine) {
      status.textContent = 'Quedó guardado en este dispositivo. Se enviará a la cuenta familiar cuando vuelva la conexión.';
      button.hidden = true;
      $('#save-reminder-later').textContent = 'Entendido';
      return;
    }
    button.disabled = true;
    button.textContent = 'Guardando…';
    const synced = await syncRemoteState();
    button.disabled = false;
    if (synced) {
      status.textContent = '¡Listo! El avance también quedó guardado en la cuenta familiar.';
      button.hidden = true;
      $('#save-reminder-later').textContent = 'Seguir';
    } else {
      status.textContent = 'El avance quedó guardado en este dispositivo. Intentaremos sincronizarlo nuevamente más tarde.';
      button.textContent = 'Reintentar guardado';
    }
  }

  function handleVisibilityChange() {
    if (document.visibilityState === 'hidden') {
      saveState();
      if (session?.answers?.length || session?.finished) saveReminderPending = true;
      return;
    }
    if (saveReminderPending && !$('#exercise-dialog')?.open) {
      saveReminderPending = false;
      window.setTimeout(() => openSaveReminder('return'), 250);
    }
  }

  function sessionSummaryHtml() {
    const total = session.answers.length;
    const correct = session.answers.filter(a => a.correct).length;
    const ratio = total ? correct / total : 0;
    let extra = '';
    if (session.type === 'diagnostico') extra = '<p>Con estas primeras evidencias la app ya puede elegir mejor qué conviene practicar después.</p>';
    if (session.type === 'simulacro' && session.school === 'monserrat' && session.area === 'lengua') extra += '<p>La producción escrita se incluye como revisión guiada; su ponderación todavía no equivale al puntaje oficial del examen.</p>';
    const review = session.type === 'practica' ? '' : sessionReviewHtml();
    const focus = sessionFocus();
    return `<div class="today-card session-summary-card"><strong>Sesión terminada</strong><p>${summaryMessage(ratio)}</p>${focus}${extra}</div>${review}`;
  }

  function sessionFocus() {
    const grouped = {};
    session.answers.forEach(answer => {
      const exercise = exercises.find(e => e.id === answer.id);
      if (!exercise) return;
      (grouped[exercise.habilidad] ||= []).push({ answer, exercise });
    });
    const rows = Object.entries(grouped).map(([skillId, list]) => ({
      skill: skillsById.get(skillId), total: list.length, correct: list.filter(row => row.answer.correct).length
    })).filter(row => row.skill);
    if (!rows.length) return '';
    const best = [...rows].sort((a, b) => (b.correct / b.total) - (a.correct / a.total))[0];
    const focus = [...rows].sort((a, b) => (a.correct / a.total) - (b.correct / b.total))[0];
    const strength = best.correct / best.total >= .7 ? `Hoy avanzaste especialmente en <b>${escapeHtml(best.skill.nombre)}</b>. ` : '';
    return `<p class="session-focus">${strength}Próximo paso: la app va a volver sobre <b>${escapeHtml(focus.skill.nombre)}</b> en una práctica breve.</p>`;
  }

  function sessionReviewHtml() {
    const wrong = session.answers.filter(a => !a.correct).map(a => ({ a, e: exercises.find(e => e.id === a.id) })).filter(x => x.e && x.e.tipo !== 'selfcheck');
    if (!wrong.length) return '<div class="feedback ok"><strong>Corrección final</strong>No quedaron respuestas objetivas para revisar.</div>';
    return `<div class="progress-group"><h3>Para revisar</h3>${wrong.map(({e}) => `<div class="priority-item"><div><strong>${escapeHtml(skillsById.get(e.habilidad)?.nombre || 'Actividad')}</strong><small>Respuesta esperada: ${escapeHtml(String(e.respuesta))}. ${escapeHtml(e.explicacion || '')}</small></div></div>`).join('')}</div>`;
  }

  function summaryMessage(ratio) {
    if (ratio >= .8) return 'Muy buen desempeño. La app va a mantener repasos breves para que esos contenidos sigan firmes.';
    if (ratio >= .55) return 'Hay una buena base. Las próximas prácticas van a concentrarse en los temas que todavía necesitan afianzarse.';
    return 'Ya tenemos información útil para empezar. La app va a bajar la dificultad, reforzar conceptos y volver a probarlos más adelante.';
  }

  function closeExercise(confirmClose) {
    if (!session) { if ($('#exercise-dialog').open) $('#exercise-dialog').close(); return; }
    if (confirmClose && !session.finished && session.index < session.items.length - 1) {
      if (!window.confirm('¿Querés salir de esta sesión? Las respuestas ya registradas quedan guardadas.')) return;
    }
    session = null;
    document.dispatchEvent(new CustomEvent('ingreso:exercise-hidden', { detail: { dialogId: 'exercise-dialog' } }));
    if ($('#exercise-dialog').open) $('#exercise-dialog').close();
    renderAll();
  }

  function recordAttempt(e, correct, weight = 1, profileId = null) {
    const engine = window.IngresoPedagogy;
    const pid = profileId || currentResponderId();
    const profile = state.profiles[pid];
    if (!engine || !profile) return;

    const before = skillAnalysis(pid, e.habilidad);
    const now = Date.now();
    const purpose = engine.derivePurpose(before, {
      sessionType: session?.type || 'practica',
      difficulty: e.dificultad || 2,
      now
    });
    const event = engine.createEvidence({
      profileId: pid,
      exercise: e,
      correct,
      hintUsed: Boolean(session?.hintUsed),
      sessionType: session?.type || 'practica',
      origin: session?.origin || 'manual',
      purpose,
      durationMs: session?.currentStartedAt ? now - session.currentStartedAt : null,
      evaluationWeight: weight,
      school: session?.school || null,
      at: now
    });
    engine.applyAttempt(profile, e, event, { maxDifficulty: skillMaxDifficulty(e.habilidad) });
    markExerciseUsedToday(pid, e.id);
    saveState();
  }

  function aggregateSkill(ids, skillId) {
    const rows = ids.map(id => {
      const progress = state.profiles[id]?.progress?.[skillId];
      const pedagogy = skillAnalysis(id, skillId);
      return progress || pedagogy?.state !== 'sin_evidencia' ? { progress: progress || {}, pedagogy } : null;
    }).filter(Boolean);

    if (!rows.length) return { attempts: 0, correct: 0, mastery: 0, lastAt: 0, pedagogy: null };
    const pedagogies = rows.map(row => row.pedagogy).filter(Boolean);
    const selectedPedagogy = [...pedagogies].sort((a, b) => pedagogyPriority(a) - pedagogyPriority(b))[0] || null;
    return {
      attempts: rows.reduce((sum, row) => sum + Number(row.progress.attempts || 0), 0),
      correct: rows.reduce((sum, row) => sum + Number(row.progress.correct || 0), 0),
      mastery: rows.length ? Math.round(rows.reduce((sum, row) => sum + Number(row.progress.mastery || 0), 0) / rows.length) : 0,
      lastAt: Math.max(...rows.map(row => Number(row.progress.lastAt || 0)), 0),
      pedagogy: selectedPedagogy
    };
  }

  function aggregateArea(ids, area) {
    const rows = skills
      .filter(skill => skill.area === area)
      .map(skill => aggregateSkill(ids, skill.id))
      .filter(row => row.attempts > 0 && row.pedagogy);
    if (!rows.length) return { seen: false, label: 'Por descubrir', message: 'El diagnóstico va a dar las primeras pistas.' };

    const analyses = rows.map(row => row.pedagogy);
    const needsReview = analyses.some(analysis => analysis.trend === 'revisar' || analysis.state === 'explorando');
    const improving = analyses.some(analysis => analysis.trend === 'mejorando');
    const firm = analyses.filter(analysis => ['consistente', 'consolidado'].includes(analysis.state)).length;
    if (needsReview) return { seen: true, label: improving ? 'Viene mejorando' : 'Para seguir practicando', message: improving ? 'Hay avances recientes y algunos temas para comprobar.' : 'Hay temas que necesitan un poco más de práctica.' };
    if (firm >= Math.ceil(analyses.length * 0.6)) return { seen: true, label: 'Va muy bien', message: 'Varios temas se sostienen bien; la app los va a repasar más adelante.' };
    return { seen: true, label: improving ? 'Viene mejorando' : 'En camino', message: improving ? 'Los últimos ejercicios muestran una mejora.' : 'Seguimos construyendo seguridad con ejercicios variados.' };
  }

  function totalProfileAttempts(id) { return Object.values(state.profiles[id]?.progress || {}).reduce((sum, p) => sum + (p.attempts || 0), 0); }

  function setupSupabase() {
    const cfg = window.INGRESO_CONFIG || {};
    if (!cfg.supabaseUrl || !cfg.supabaseAnonKey || !window.supabase) { renderFamily(); return; }
    try {
      supa = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey);
      supa.auth.getSession().then(({ data }) => { authUser = data.session?.user || null; if (authUser) loadRemoteState(); renderFamily(); notifyFinalAuth(); });
      supa.auth.onAuthStateChange((_event, sessionData) => { authUser = sessionData?.user || null; if (authUser) loadRemoteState(); renderFamily(); notifyFinalAuth(); });
    } catch (error) { console.error(error); supa = null; renderFamily(); }
  }

  async function signIn() {
    if (!supa) return;
    const email = $('#auth-email').value.trim(); const password = $('#auth-password').value;
    if (!email || password.length < 6) return toast('Completá correo y una contraseña de al menos 6 caracteres.');
    const { error } = await supa.auth.signInWithPassword({ email, password });
    if (error) toast('No se pudo ingresar: ' + error.message); else toast('Cuenta familiar conectada.');
  }

  async function signUp() {
    if (!supa) return;
    const email = $('#auth-email').value.trim(); const password = $('#auth-password').value;
    if (!email || password.length < 6) return toast('Completá correo y una contraseña de al menos 6 caracteres.');
    const { error } = await supa.auth.signUp({ email, password });
    if (error) toast('No se pudo crear la cuenta: ' + error.message);
    else toast('Cuenta creada. Si Supabase pide confirmación por correo, confirmala antes de ingresar.');
  }

  async function signOut() {
    if (!supa) return;
    await supa.auth.signOut(); authUser = null; renderFamily();
    toast('Sesión familiar cerrada. El progreso local se conserva.');
  }

  async function loadRemoteState() {
    if (!supa || !authUser) return;
    const { data, error } = await supa.from('study_state').select('payload,updated_at').eq('user_id', authUser.id).maybeSingle();
    if (error) { console.error(error); toast('Supabase está conectado, pero falta crear la tabla study_state o revisar sus permisos.'); return; }
    if (!data?.payload) { await syncRemoteState(); return; }
    const remote = hydrateState(data.payload);
    // Restaurar la identidad familiar aunque el estado local contaminado
    // tenga una marca de tiempo más nueva que la copia recuperada en Supabase.
    const needsNameRecovery = window.INGRESO_ACCESS_MODE !== 'visitor' &&
      ['p1', 'p2'].some(id => {
        const localName = String(state.profiles?.[id]?.name || '').trim().toLocaleLowerCase('es');
        const remoteName = String(remote.profiles?.[id]?.name || '').trim().toLocaleLowerCase('es');
        return ['invitado', 'perfil 1', 'perfil 2'].includes(localName) &&
          Boolean(remoteName) && !['invitado', 'perfil 1', 'perfil 2'].includes(remoteName);
      });
    if ((remote.updatedAt || 0) > (state.updatedAt || 0) || needsNameRecovery) {
      state = remote; rebuildPedagogySnapshots(); localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); refreshGateNames(); if (activeMode) renderAll();
      toast('Progreso actualizado desde la nube.');
    } else await syncRemoteState();
  }

  function evidenceDbRow(event) {
    return {
      event_id: event.eventId,
      user_id: authUser.id,
      profile_id: event.profileId,
      occurred_at: new Date(event.at).toISOString(),
      exercise_id: event.exerciseId,
      skill_id: event.skillId,
      area: event.area,
      school: event.school,
      difficulty: event.difficulty,
      correct: event.correct,
      hint_used: event.hintUsed,
      autonomous: event.autonomous,
      context: event.context,
      origin: event.origin,
      purpose: event.purpose,
      duration_ms: event.durationMs,
      evaluation_mode: event.evaluationMode,
      evaluation_weight: event.evaluationWeight
    };
  }

  async function syncPendingEvidence() {
    if (!supa || !authUser) return false;
    const pending = ['p1', 'p2'].flatMap(id => state.profiles[id]?.pendingEvidence || []);
    if (!pending.length) return true;
    const unique = [...new Map(pending.map(event => [event.eventId, event])).values()];
    const { error } = await supa.from('study_attempt_evidence').upsert(unique.map(evidenceDbRow), {
      onConflict: 'event_id',
      ignoreDuplicates: true
    });
    if (error) {
      console.warn('[Ingreso v6.18] Evidencias detalladas pendientes de sincronizar', error);
      return false;
    }
    const savedIds = new Set(unique.map(event => event.eventId));
    ['p1', 'p2'].forEach(id => {
      state.profiles[id].pendingEvidence = (state.profiles[id].pendingEvidence || []).filter(event => !savedIds.has(event.eventId));
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  }

  async function syncRemoteState() {
    if (!supa || !authUser) return false;
    await syncPendingEvidence();
    const { error } = await supa.from('study_state').upsert({ user_id: authUser.id, payload: state, updated_at: new Date().toISOString() }, { onConflict: 'user_id' });
    if (error) {
      console.error('Error de sincronización', error);
      return false;
    }
    return true;
  }

  function toast(message) {
    const el = $('#toast'); el.textContent = message; el.classList.add('show');
    clearTimeout(toast._timer); toast._timer = setTimeout(() => el.classList.remove('show'), 3600);
  }

  function groupBy(list, key) { return list.reduce((acc, item) => { (acc[item[key]] ||= []).push(item); return acc; }, {}); }
  function shuffle(list) { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function capitalize(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : ''; }
  function clamp(n, min, max) { return Math.min(max, Math.max(min, n)); }
  function escapeHtml(value) { return String(value ?? '').replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c])); }
  function escapeAttr(value) { return escapeHtml(value); }
})();
