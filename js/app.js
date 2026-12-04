// Main Application Controller
window.App = (function () {
  const STORAGE_KEY = 'computer_time_machine_v1';

  let state = {
    currentStage: 'intro',
    score: 0,
    completedStages: [],
    completedTasks: [],
    studentName: ''
  };

  const STAGE_REQUIREMENTS = {
    era1: ['era1_pebbles', 'era1_tally'],
    era2: ['era2_match', 'era2_x', 'era2_v', 'era2_seq'],
    era3: ['era3_5', 'era3_8'],
    era4: ['era4_quiz'],
    era5: ['era5_quiz'],
    era6: ['era6_binary'],
    era7: ['era7_quiz'],
    era8: ['era8_reflect'],
    game1: ['sum_game1'],
    game2: ['sum_game2'],
    game3: ['sum_game3'],
    game4: ['sum_game4'],
    game5: ['sum_game5']
  };

  function reconcileProgress() {
    state.completedStages = state.completedStages.filter((stageId) => {
      if (stageId === 'intro') return true;
      const reqs = STAGE_REQUIREMENTS[stageId];
      if (!reqs) return false;
      return reqs.every((t) => state.completedTasks.includes(t));
    });
    if (state.currentStage === 'certificate' && state.completedStages.includes('game5')) {
      state.completedStages.push('certificate');
    }
    if (!canAccessStage(state.currentStage)) {
      state.currentStage = getHighestUnlockedStage();
    }
  }

  function loadState() {
    // Clear any previously saved localStorage progress so every new opening starts fresh
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (_) {
      // Ignore storage errors in restricted contexts
    }
  }

  function saveState() {
    // Automatic persistent saving is disabled; progress stays in memory during the active session
  }

  function launchConfetti() {
    const container = document.getElementById('confetti-container');
    if (!container) return;
    const colors = ['#f59e0b', '#10b981', '#3b82f6', '#ec4899', '#8b5cf6', '#facc15'];
    for (let i = 0; i < 28; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.backgroundColor = colors[i % colors.length];
      piece.style.animationDelay = `${Math.random() * 0.35}s`;
      piece.style.transform = `rotate(${Math.random() * 360}deg)`;
      container.appendChild(piece);
      setTimeout(() => piece.remove(), 2100);
    }
  }

  function isTaskDone(taskId) {
    return state.completedTasks.includes(taskId);
  }

  function isStageCompleted(stageId) {
    return state.completedStages.includes(stageId);
  }

  function awardTask(taskId, points) {
    AudioEngine.playSuccess();
    launchConfetti();
    if (!state.completedTasks.includes(taskId)) {
      state.completedTasks.push(taskId);
      state.score += points;
      saveState();
      updateHud();
    }
  }

  function completeStage(stageId) {
    if (!state.completedStages.includes(stageId)) {
      state.completedStages.push(stageId);
      saveState();
      updateHud();
      refreshArcadeTabs();
    }
  }

  function refreshArcadeTabs() {
    document.querySelectorAll('#app-main .game-tab').forEach((tab) => {
      const targetId = tab.dataset.goto;
      if (!targetId) return;
      const unlocked = canAccessStage(targetId);
      const done = isStageCompleted(targetId);
      tab.disabled = !unlocked;
      tab.classList.toggle('locked', !unlocked);
      tab.classList.toggle('completed', done);
      const rawLabel = tab.textContent.replace(/^(✅|🔒)\s*/, '');
      tab.textContent = `${done ? '✅ ' : !unlocked ? '🔒 ' : ''}${rawLabel}`;
      if (unlocked && !tab.dataset.wired) {
        tab.dataset.wired = '1';
        tab.addEventListener('click', () => goToStage(targetId, false));
      }
    });
  }

  function getStageIndex(stageId) {
    return GameData.STAGES.findIndex((s) => s.id === stageId);
  }

  function canAccessStage(stageId) {
    const targetIdx = getStageIndex(stageId);
    if (targetIdx <= 0) return true;
    for (let i = 0; i < targetIdx; i++) {
      if (!isStageCompleted(GameData.STAGES[i].id)) {
        return false;
      }
    }
    return true;
  }

  function getHighestUnlockedStage() {
    for (let i = 0; i < GameData.STAGES.length; i++) {
      const s = GameData.STAGES[i];
      if (!isStageCompleted(s.id)) {
        return s.id;
      }
    }
    return GameData.STAGES[GameData.STAGES.length - 1].id;
  }

  function showLockNotice() {
    AudioEngine.playError();
    const nextBtn = document.getElementById('btn-next');
    if (nextBtn) {
      nextBtn.classList.remove('btn-shake');
      void nextBtn.offsetWidth;
      nextBtn.classList.add('btn-shake');
    }
    const pill = document.querySelector('.core-message-pill');
    if (pill) {
      pill.classList.add('lock-alert');
      setTimeout(() => pill.classList.remove('lock-alert'), 900);
    }
    const activity = document.querySelector('#app-main .activity-box');
    if (activity) {
      activity.scrollIntoView({ behavior: 'smooth', block: 'center' });
      activity.classList.remove('activity-pulse');
      void activity.offsetWidth;
      activity.classList.add('activity-pulse');
    }
  }

  function updateHud() {
    const idx = getStageIndex(state.currentStage);
    const stageObj = GameData.STAGES[idx] || GameData.STAGES[0];
    const totalPlayable = GameData.STAGES.length - 1; // 14 stages after intro
    const completedCount = state.completedStages.filter((id) => id !== 'intro').length;
    const pct = Math.min(100, Math.round((completedCount / totalPlayable) * 100));

    document.getElementById('stage-label').textContent = stageObj.label;
    document.getElementById('progress-text').textContent = `${completedCount} / ${totalPlayable} ეტაპი`;
    document.getElementById('progress-fill').style.width = `${pct}%`;
    document.querySelector('.progress-track').setAttribute('aria-valuenow', String(pct));
    document.getElementById('score-value').textContent = String(state.score);

    const prevBtn = document.getElementById('btn-prev');
    const nextBtn = document.getElementById('btn-next');
    const bottomNav = document.getElementById('bottom-nav');
    const corePill = document.querySelector('.core-message-pill');

    if (state.currentStage === 'intro') {
      bottomNav.classList.add('hidden');
    } else {
      bottomNav.classList.remove('hidden');
      prevBtn.disabled = idx <= 0;
      const isLast = idx >= GameData.STAGES.length - 1;
      const canGoNext = !isLast && isStageCompleted(state.currentStage);
      nextBtn.disabled = isLast || !canGoNext;
      nextBtn.classList.toggle('btn-locked', !isLast && !canGoNext);

      if (isLast) {
        nextBtn.innerHTML = '🏆 დასრულებულია';
      } else if (!canGoNext) {
        nextBtn.innerHTML = '🔒 ჯერ დავალება';
      } else {
        nextBtn.innerHTML = idx === GameData.STAGES.length - 2 ? '🏆 სერტიფიკატი' : 'შემდეგი ➡️';
      }

      if (corePill) {
        if (!isLast && !canGoNext) {
          corePill.innerHTML = '<span>🔒</span><span>შემდეგ ეტაპზე გადასასვლელად ჯერ შეასრულე ამ გვერდის დავალება!</span>';
        } else {
          corePill.innerHTML = '<span>💡</span><span>კომპიუტერი ადამიანის მრავალსაუკუნოვანი აღმოჩენების შედეგია!</span>';
        }
      }
    }
  }

  function showTimeWarp(labelText, callback) {
    const overlay = document.getElementById('warp-overlay');
    const label = document.getElementById('warp-label');
    if (!overlay || !label) {
      callback();
      return;
    }
    label.textContent = `⏳ გადავდივართ: ${labelText}`;
    overlay.classList.remove('hidden');
    AudioEngine.playTimeWarp();
    setTimeout(() => {
      callback();
      overlay.classList.add('hidden');
    }, 520);
  }

  function goToStage(stageId, withWarp = true) {
    AudioEngine.unlockAudio();
    const target = GameData.STAGES.find((s) => s.id === stageId);
    if (!target) return;

    if (!canAccessStage(stageId)) {
      showLockNotice();
      return;
    }

    const doSwitch = () => {
      state.currentStage = stageId;
      if (stageId === 'certificate') {
        completeStage('certificate');
        AudioEngine.playFanfare();
        launchConfetti();
      }
      saveState();
      renderStage();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (withWarp) {
      showTimeWarp(target.short, doSwitch);
    } else {
      AudioEngine.playClick();
      doSwitch();
    }
  }

  function renderIntro(main) {
    main.innerHTML = `
      <div class="stage-card">
        <div class="intro-hero">
          <div>
            <span class="intro-badge">🕰️ საგანმანათლებლო თავგადასავალი მე-3 კლასელებისთვის</span>
            <h1 class="intro-title">კომპიუტერის დროის მანქანა</h1>
            <p class="intro-subtitle">მოგზაურობა კენჭებიდან ხელოვნურ ინტელექტამდე!</p>

            ${Mascot.renderGuide(
              'გამარჯობა, პატარა გამომგონებლებო! დღეს საოცარ მოგზაურობაში მივდივართ. გავიგებთ, როგორ ისწავლა ადამიანმა დათვლა, როგორ გამოიგონა რიცხვები, როგორ შექმნა პირველი გამომთვლელი მანქანები და როგორ გაჩნდა კომპიუტერი. მზად ხართ? მაშინ დავიწყოთ!',
              'excited'
            )}

            <div style="display:flex; gap:12px; flex-wrap:wrap; margin-top: 20px;">
              <button type="button" id="btn-start-journey" class="btn btn-accent btn-lg">🚀 დავიწყოთ მოგზაურობა!</button>
              ${state.completedStages.length > 0 && state.currentStage === 'intro' ? '<button type="button" id="btn-continue-map" class="btn btn-secondary">🗺️ ეპოქების რუკა</button>' : ''}
            </div>

            <div class="era-preview-strip">
              <span class="era-chip">🪨 კენჭები</span>
              <span class="era-chip">🏛️ რომაული ციფრები</span>
              <span class="era-chip">🧮 აბაკი</span>
              <span class="era-chip">⚙️ პასკალი</span>
              <span class="era-chip">🏢 ENIAC</span>
              <span class="era-chip">💡 0 და 1</span>
              <span class="era-chip">🖥️ პერსონალური კომპ.</span>
              <span class="era-chip">🤖 AI</span>
            </div>
          </div>

          <div class="time-machine-visual">
            <img class="time-machine-img" src="assets/images/time-machine.jpg" alt="დროის მანქანა და რობოტი" />
            <p style="margin:12px 0 0; font-weight:800; color:#312e81;">⏳ ჩაჯექი დროის მანქანაში და იმოგზაურე 8 ეპოქაში!</p>
          </div>
        </div>
      </div>
    `;

    document.getElementById('btn-start-journey').addEventListener('click', () => {
      completeStage('intro');
      goToStage('era1', true);
    });

    const contBtn = document.getElementById('btn-continue-map');
    if (contBtn) {
      contBtn.addEventListener('click', openMapModal);
    }
  }

  function renderCertificate(main) {
    main.innerHTML = `
      <div class="stage-card">
        <div class="era-header">
          <div>
            <span class="era-tag">🏆 თამაშის დასასრული</span>
            <h1 class="era-title">გილოცავ, პატარა მკვლევარო!</h1>
          </div>
        </div>

        ${Mascot.renderGuide(
          'გილოცავ! შენ წარმატებით იმოგზაურე დროში, შეისწავლე რიცხვების ისტორია და აღმოაჩინე კომპიუტერის შექმნის საიდუმლო!',
          'celebrating'
        )}

        <div class="core-message-box">
          💡 კომპიუტერი ერთ დღეში არ შექმნილა. მისი შექმნა ადამიანების მრავალსაუკუნოვანი აღმოჩენების, გამოგონებებისა და ცოდნის განვითარების შედეგია.
        </div>

        <div class="cert-controls">
          <input type="text" id="student-name-input" class="cert-input" placeholder="ჩაწერე შენი სახელი და გვარი..." value="${escapeHtml(state.studentName)}" maxlength="40" aria-label="მოსწავლის სახელი" />
          <button type="button" id="btn-download-cert" class="btn btn-success">💾 სურათად შენახვა (PNG)</button>
          <button type="button" id="btn-play-again" class="btn btn-secondary">🔄 თავიდან მოგზაურობა</button>
        </div>

        <div class="cert-canvas-wrap">
          <canvas id="cert-canvas" class="cert-canvas" width="900" height="580"></canvas>
        </div>
      </div>
    `;

    const input = document.getElementById('student-name-input');
    const canvas = document.getElementById('cert-canvas');
    Certificate.drawCertificate(canvas, state.studentName, state.score);

    input.addEventListener('input', () => {
      state.studentName = input.value;
      saveState();
      Certificate.drawCertificate(canvas, state.studentName, state.score);
    });

    document.getElementById('btn-download-cert').addEventListener('click', () => {
      AudioEngine.playFanfare();
      Certificate.download(canvas, state.studentName);
    });

    document.getElementById('btn-play-again').addEventListener('click', () => {
      AudioEngine.playClick();
      goToStage('intro', false);
    });
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderStage() {
    const main = document.getElementById('app-main');
    if (!main) return;

    const map = {
      intro: renderIntro,
      era1: Games.renderEra1,
      era2: Games.renderEra2,
      era3: Games.renderEra3,
      era4: Games.renderEra4,
      era5: Games.renderEra5,
      era6: Games.renderEra6,
      era7: Games.renderEra7,
      era8: Games.renderEra8,
      game1: Games.renderGame1,
      game2: Games.renderGame2,
      game3: Games.renderGame3,
      game4: Games.renderGame4,
      game5: Games.renderGame5,
      certificate: renderCertificate
    };

    const renderer = map[state.currentStage] || renderIntro;
    renderer(main, api);
    wireGlossaryButtons(main);
    updateHud();
  }

  function wireGlossaryButtons(root) {
    root.querySelectorAll('.term-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.term;
        const entry = GameData.GLOSSARY[key];
        if (!entry) return;
        AudioEngine.playClick();
        document.getElementById('glossary-title').textContent = `💡 ${entry.term}`;
        document.getElementById('glossary-body').innerHTML = `<p style="font-size:1.1rem; line-height:1.6;">${entry.desc}</p>`;
        document.getElementById('glossary-modal').classList.remove('hidden');
      });
    });
  }

  function openMapModal() {
    AudioEngine.playClick();
    const grid = document.getElementById('timeline-grid');
    grid.innerHTML = GameData.STAGES.map((stage) => {
      const isCur = stage.id === state.currentStage;
      const isDone = isStageCompleted(stage.id);
      const isUnlocked = canAccessStage(stage.id);
      return `
        <button type="button" class="map-node ${isCur ? 'current' : ''} ${isDone ? 'done' : ''} ${!isUnlocked ? 'locked' : ''}" data-stage="${stage.id}" ${!isUnlocked ? 'disabled' : ''}>
          <span style="font-size:1.45rem;">${isUnlocked ? stage.icon : '🔒'}</span>
          <div>
            <div>${stage.short}</div>
            <div style="font-size:0.78rem; opacity:0.75;">${stage.eraYear}${isDone ? ' • ✅' : !isUnlocked ? ' • დაბლოკილია' : ''}</div>
          </div>
        </button>
      `;
    }).join('');

    grid.querySelectorAll('.map-node:not([disabled])').forEach((node) => {
      node.addEventListener('click', () => {
        document.getElementById('map-modal').classList.add('hidden');
        goToStage(node.dataset.stage, true);
      });
    });

    document.getElementById('map-modal').classList.remove('hidden');
  }

  function closeModals() {
    document.getElementById('map-modal').classList.add('hidden');
    document.getElementById('glossary-modal').classList.add('hidden');
  }

  function bindGlobalEvents() {
    document.getElementById('btn-home').addEventListener('click', () => goToStage('intro', false));
    document.getElementById('btn-map').addEventListener('click', openMapModal);
    document.getElementById('btn-close-map').addEventListener('click', closeModals);
    document.getElementById('map-backdrop').addEventListener('click', closeModals);
    document.getElementById('btn-close-glossary').addEventListener('click', closeModals);
    document.getElementById('btn-ok-glossary').addEventListener('click', closeModals);
    document.getElementById('glossary-backdrop').addEventListener('click', closeModals);

    document.getElementById('btn-prev').addEventListener('click', () => {
      const idx = getStageIndex(state.currentStage);
      if (idx > 0) {
        goToStage(GameData.STAGES[idx - 1].id, true);
      }
    });

    document.getElementById('btn-next').addEventListener('click', () => {
      const idx = getStageIndex(state.currentStage);
      if (idx < GameData.STAGES.length - 1) {
        if (!isStageCompleted(state.currentStage)) {
          showLockNotice();
          return;
        }
        goToStage(GameData.STAGES[idx + 1].id, true);
      }
    });

    document.getElementById('btn-music').addEventListener('click', () => {
      AudioEngine.unlockAudio();
      const on = AudioEngine.toggleMusic();
      const btn = document.getElementById('btn-music');
      btn.classList.toggle('muted', !on);
      document.getElementById('music-icon').textContent = on ? '🎵' : '🔇';
    });

    document.getElementById('btn-sfx').addEventListener('click', () => {
      AudioEngine.unlockAudio();
      const on = AudioEngine.toggleSfx();
      const btn = document.getElementById('btn-sfx');
      btn.classList.toggle('muted', !on);
      document.getElementById('sfx-icon').textContent = on ? '🔊' : '🔈';
    });

    document.getElementById('btn-reset-progress').addEventListener('click', () => {
      state = {
        currentStage: 'intro',
        score: 0,
        completedStages: [],
        completedTasks: [],
        studentName: ''
      };
      saveState();
      closeModals();
      renderStage();
    });
  }

  const api = {
    awardTask,
    completeStage,
    isTaskDone,
    isStageCompleted,
    canAccessStage,
    goToStage
  };

  function init() {
    loadState();
    bindGlobalEvents();
    renderStage();
  }

  document.addEventListener('DOMContentLoaded', init);

  return api;
})();
