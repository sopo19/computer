// Interactive Era Views and Summary Games
window.Games = (function () {
  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function feedbackHtml(id) {
    return `<div id="${id}" class="feedback-banner hidden" role="status"></div>`;
  }

  function showFeedback(id, isSuccess, message) {
    const el = document.getElementById(id);
    if (!el) return;
    el.className = `feedback-banner ${isSuccess ? 'success' : 'hint'}`;
    el.innerHTML = `<span>${isSuccess ? '🎉' : '💡'}</span><span>${message}</span>`;
  }

  function termBtn(key, label) {
    return `<button type="button" class="term-btn" data-term="${key}">📖 ${label}</button>`;
  }

  // =========================================================
  // ERA 1: როგორ დაიწყო დათვლა?
  // =========================================================
  function renderEra1(container, app) {
    let pebbleClicks = [false, false, false, false, false];
    let taskADone = app.isTaskDone('era1_pebbles');
    let taskBDone = app.isTaskDone('era1_tally');

    container.innerHTML = `
      <div class="stage-card">
        <div class="era-header">
          <div>
            <span class="era-tag">🪨 პირველი ეპოქა • უძველესი დრო</span>
            <h1 class="era-title">როგორ დაიწყო დათვლა?</h1>
          </div>
        </div>

        <div class="era-content-grid">
          <div class="illustration-box">
            <img class="illustration-img" src="assets/images/era1-counting.jpg" alt="უძველესი ადამიანი ითვლის თითებით, კენჭებით და ხაზებით" />
            <div class="illustration-caption">თითები, კენჭები და ქვებზე გაკეთებული ხაზები — დათვლის პირველი ხერხები</div>
          </div>
          <div>
            <div class="story-box">
              <p>ძველად ადამიანებს არ ჰქონდათ კალკულატორები და კომპიუტერები. ისინი ნივთების დასათვლელად თითებს, კენჭებსა და ქვებზე გაკეთებულ ხაზებს იყენებდნენ.</p>
              <p>დროთა განმავლობაში ადამიანებმა რიცხვების ჩაწერის სხვადასხვა ხერხი გამოიგონეს.</p>
            </div>
            ${Mascot.renderGuide('მოდი, ჩვენც გამოვცადოთ ძველი ხერხი! ჯერ დააწკაპუნე თითოეულ კენჭს და დაითვალე, შემდეგ კი ქვაზე ამოკაწრული ხაზები გადათვალე!')}
          </div>
        </div>

        <div class="activity-box">
          <div class="activity-header">
            <h2 class="activity-title">🎯 დავალება 1: დაითვალე კენჭები</h2>
            <span id="e1a-status" class="activity-status ${taskADone ? 'done' : ''}">${taskADone ? '✅ შესრულებულია' : 'დააწკაპუნე კენჭებს'}</span>
          </div>
          <p>დააწკაპუნე ყველა კენჭს სათითაოდ და შემდეგ აირჩიე, სულ რამდენი კენჭია:</p>
          <div class="pebble-board" id="pebble-board">
            ${pebbleClicks.map((_, idx) => `<button type="button" class="pebble-btn" data-idx="${idx}">🪨</button>`).join('')}
          </div>
          <div class="choice-grid" id="e1a-choices">
            ${[3, 5, 6, 4].map((n) => `<button type="button" class="choice-btn" data-val="${n}">${n} კენჭი</button>`).join('')}
          </div>
          ${feedbackHtml('e1a-fb')}
        </div>

        <div class="activity-box">
          <div class="activity-header">
            <h2 class="activity-title">🎯 დავალება 2: გამოიცანი ხაზების რაოდენობა</h2>
            <span id="e1b-status" class="activity-status ${taskBDone ? 'done' : ''}">${taskBDone ? '✅ შესრულებულია' : 'დაითვალე ხაზები'}</span>
          </div>
          <p>შეხედე ქვაზე გაკეთებულ ხაზებს. სულ რამდენი ხაზია გამოსახული?</p>
          <div class="tally-board" aria-label="7 ხაზი">
            <div class="tally-group">
              <div class="tally-stick"></div><div class="tally-stick"></div><div class="tally-stick"></div><div class="tally-stick"></div><div class="tally-stick"></div>
            </div>
            <div class="tally-group">
              <div class="tally-stick"></div><div class="tally-stick"></div>
            </div>
          </div>
          <div class="choice-grid" id="e1b-choices">
            ${[5, 6, 7, 8].map((n) => `<button type="button" class="choice-btn" data-val="${n}">${n} ხაზი</button>`).join('')}
          </div>
          ${feedbackHtml('e1b-fb')}
        </div>
      </div>
    `;

    let countSoFar = 0;
    container.querySelectorAll('.pebble-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        if (!pebbleClicks[idx]) {
          pebbleClicks[idx] = true;
          countSoFar++;
          btn.classList.add('counted');
          btn.textContent = String(countSoFar);
          AudioEngine.playBead();
        }
      });
    });

    container.querySelectorAll('#e1a-choices .choice-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = Number(btn.dataset.val);
        if (val === 5) {
          btn.classList.add('correct');
          app.awardTask('era1_pebbles', 15);
          document.getElementById('e1a-status').textContent = '✅ შესრულებულია';
          document.getElementById('e1a-status').classList.add('done');
          showFeedback('e1a-fb', true, 'ყოჩაღ! აქ ნამდვილად 5 კენჭია! (+15 ქულა)');
          if (app.isTaskDone('era1_tally')) app.completeStage('era1');
        } else {
          btn.classList.add('wrong');
          AudioEngine.playError();
          showFeedback('e1a-fb', false, 'მინიშნება: დააწკაპუნე თითოეულ კენჭს რიგრიგობით და ხმამაღლა დაითვალე 1-დან 5-მდე. სცადე ხელახლა!');
          setTimeout(() => btn.classList.remove('wrong'), 500);
        }
      });
    });

    container.querySelectorAll('#e1b-choices .choice-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = Number(btn.dataset.val);
        if (val === 7) {
          btn.classList.add('correct');
          app.awardTask('era1_tally', 15);
          document.getElementById('e1b-status').textContent = '✅ შესრულებულია';
          document.getElementById('e1b-status').classList.add('done');
          showFeedback('e1b-fb', true, 'სუპერ! მარცხნივ 5 ხაზია, მარჯვნივ 2 — სულ 7 ხაზია! (+15 ქულა)');
          if (app.isTaskDone('era1_pebbles')) app.completeStage('era1');
        } else {
          btn.classList.add('wrong');
          AudioEngine.playError();
          showFeedback('e1b-fb', false, 'მინიშნება: პირველ ჯგუფში 5 ხაზია, მეორეში — 2. რამდენია 5 + 2? სცადე ხელახლა!');
          setTimeout(() => btn.classList.remove('wrong'), 500);
        }
      });
    });

    if (taskADone && taskBDone) {
      showFeedback('e1a-fb', true, 'დავალება უკვე შესრულებული გაქვს!');
      showFeedback('e1b-fb', true, 'დავალება უკვე შესრულებული გაქვს!');
    }
  }

  // =========================================================
  // ERA 2: რომაული და ინდურ-არაბული ციფრები
  // =========================================================
  function renderEra2(container, app) {
    const matchPairs = [
      { roman: 'I', value: 1 },
      { roman: 'V', value: 5 },
      { roman: 'X', value: 10 },
      { roman: 'L', value: 50 },
      { roman: 'C', value: 100 }
    ];
    const rightCol = shuffle(matchPairs);
    let selectedRoman = null;
    let matchedCount = 0;

    function checkEra2Done() {
      if (
        app.isTaskDone('era2_match') &&
        app.isTaskDone('era2_x') &&
        app.isTaskDone('era2_v') &&
        app.isTaskDone('era2_seq')
      ) {
        app.completeStage('era2');
      }
    }

    container.innerHTML = `
      <div class="stage-card">
        <div class="era-header">
          <div>
            <span class="era-tag">🏛️ მეორე ეპოქა • ძველი რომი და ინდოეთი</span>
            <h1 class="era-title">რომაული და ინდურ-არაბული ციფრები</h1>
          </div>
        </div>

        <div class="era-content-grid">
          <div class="illustration-box">
            <img class="illustration-img" src="assets/images/era2-roman.jpg" alt="რომაული წარწერები ქვაზე და ციფრები" />
            <div class="illustration-caption">ძველ რომში რიცხვებს ქვებზე ასოებით კვეთდნენ</div>
          </div>
          <div>
            <div class="story-box">
              <p>ძველ რომში ადამიანები რიცხვებს ასოების საშუალებით წერდნენ. ამ ნიშნებს <strong>რომაული ციფრები</strong> ეწოდება:</p>
              <div class="roman-grid">
                ${GameData.ROMAN_MAP.map((r) => `
                  <div class="roman-card">
                    <div class="roman-sym">${r.roman}</div>
                    <div class="roman-val">= ${r.value}</div>
                  </div>
                `).join('')}
              </div>
              <p>ხოლო ციფრები, რომლებსაც დღეს ვიყენებთ, <strong>ინდოეთში</strong> ჩამოყალიბდა და <strong>არაბულენოვანი მეცნიერების</strong> მეშვეობით გავრცელდა ევროპაში:</p>
              <div class="digits-strip">
                ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => `<span class="digit-pill ${d === 0 ? 'zero-hero' : ''}">${d}</span>`).join('')}
              </div>
            </div>
          </div>
        </div>

        <div class="zero-demo">
          <strong>🌟 განსაკუთრებული გმირი — ნული (0)!</strong>
          <p style="margin: 6px 0;">ნულმა რიცხვების ჩაწერა და გამოთვლები გაცილებით გაამარტივა. დააწკაპუნე და ნახე, როგორ ცვლის 0 რიცხვს:</p>
          <div class="zero-demo-nums">
            <button type="button" class="btn btn-secondary zero-btn" data-txt="1 — ერთი ერთეული">1</button>
            <button type="button" class="btn btn-secondary zero-btn" data-txt="10 — ერთი 0-ით უკვე ათი გახდა!">10</button>
            <button type="button" class="btn btn-secondary zero-btn" data-txt="100 — ორი 0-ით ასი გახდა!">100</button>
          </div>
          <p id="zero-explain" style="margin: 10px 0 0; font-weight: 800; color: #b45309;">დააწკაპუნე 1, 10 ან 100-ს!</p>
        </div>

        <!-- Activity 2A: Match Roman Numerals -->
        <div class="activity-box">
          <div class="activity-header">
            <h2 class="activity-title">🎯 1. დააკავშირე რომაული ციფრი შესაბამის რიცხვთან</h2>
            <span id="e2m-status" class="activity-status ${app.isTaskDone('era2_match') ? 'done' : ''}">${app.isTaskDone('era2_match') ? '✅ შესრულებულია' : '0 / 5 წყვილი'}</span>
          </div>
          <p>ჯერ დააწკაპუნე რომაულ ასოს მარცხნივ, შემდეგ — მის მნიშვნელობას მარჯვნივ.</p>
          <div class="match-container">
            <div class="match-col" id="e2-left">
              ${matchPairs.map((p) => `<button type="button" class="match-item" data-val="${p.value}">${p.roman}</button>`).join('')}
            </div>
            <div class="match-col" id="e2-right">
              ${rightCol.map((p) => `<button type="button" class="match-item" data-val="${p.value}">${p.value}</button>`).join('')}
            </div>
          </div>
          ${feedbackHtml('e2m-fb')}
        </div>

        <!-- Activity 2B, 2C, 2D: Quick Questions -->
        <div class="activity-box">
          <div class="activity-header">
            <h2 class="activity-title">🎯 2. გამოიცანი ციფრები</h2>
          </div>

          <p><strong>ა) რას ნიშნავს რომაული ციფრი X?</strong></p>
          <div class="choice-grid" id="e2-q-x">
            ${[5, 10, 50, 100].map((v) => `<button type="button" class="choice-btn" data-val="${v}">${v}</button>`).join('')}
          </div>
          ${feedbackHtml('e2x-fb')}

          <p style="margin-top: 18px;"><strong>ბ) რას ნიშნავს რომაული ციფრი V?</strong></p>
          <div class="choice-grid" id="e2-q-v">
            ${[1, 5, 10, 50].map((v) => `<button type="button" class="choice-btn" data-val="${v}">${v}</button>`).join('')}
          </div>
          ${feedbackHtml('e2v-fb')}

          <p style="margin-top: 18px;"><strong>გ) რომელი ციფრი აკლია მიმდევრობაში: 0, 1, 2, __, 4?</strong></p>
          <div class="choice-grid" id="e2-q-seq">
            ${[2, 3, 5, 6].map((v) => `<button type="button" class="choice-btn" data-val="${v}">${v}</button>`).join('')}
          </div>
          ${feedbackHtml('e2s-fb')}
        </div>
      </div>
    `;

    container.querySelectorAll('.zero-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        AudioEngine.playClick();
        document.getElementById('zero-explain').textContent = btn.dataset.txt;
      });
    });

    // Matching logic
    container.querySelectorAll('#e2-left .match-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.classList.contains('matched')) return;
        AudioEngine.playClick();
        container.querySelectorAll('#e2-left .match-item').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        selectedRoman = btn;
      });
    });

    container.querySelectorAll('#e2-right .match-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.classList.contains('matched')) return;
        if (!selectedRoman) {
          showFeedback('e2m-fb', false, 'ჯერ მარცხენა სვეტიდან აირჩიე რომაული ციფრი!');
          return;
        }
        if (selectedRoman.dataset.val === btn.dataset.val) {
          selectedRoman.classList.remove('active');
          selectedRoman.classList.add('matched');
          btn.classList.add('matched');
          selectedRoman = null;
          matchedCount++;
          AudioEngine.playSuccess();
          document.getElementById('e2m-status').textContent = `${matchedCount} / 5 წყვილი`;
          if (matchedCount === 5) {
            app.awardTask('era2_match', 20);
            document.getElementById('e2m-status').textContent = '✅ შესრულებულია';
            document.getElementById('e2m-status').classList.add('done');
            showFeedback('e2m-fb', true, 'ბრავო! ყველა რომაული ციფრი სწორად დააკავშირე! (+20 ქულა)');
            checkEra2Done();
          } else {
            showFeedback('e2m-fb', true, 'სწორია! გააგრძელე შემდეგი წყვილი.');
          }
        } else {
          AudioEngine.playError();
          btn.classList.add('wrong');
          showFeedback('e2m-fb', false, 'მინიშნება: შეხედე ზემოთ ყვითელ ბარათებს (I=1, V=5, X=10, L=50, C=100) და სცადე ხელახლა!');
          setTimeout(() => btn.classList.remove('wrong'), 450);
        }
      });
    });

    function wireChoice(groupId, correctVal, taskId, fbId, successText, hintText) {
      container.querySelectorAll(`#${groupId} .choice-btn`).forEach((btn) => {
        btn.addEventListener('click', () => {
          const val = Number(btn.dataset.val);
          if (val === correctVal) {
            btn.classList.add('correct');
            app.awardTask(taskId, 10);
            showFeedback(fbId, true, successText);
            checkEra2Done();
          } else {
            btn.classList.add('wrong');
            AudioEngine.playError();
            showFeedback(fbId, false, hintText);
            setTimeout(() => btn.classList.remove('wrong'), 450);
          }
        });
      });
    }

    wireChoice('e2-q-x', 10, 'era2_x', 'e2x-fb', 'სწორია! X ნიშნავს 10-ს! (+10 ქულა)', 'მინიშნება: დააკვირდი რომაულ ცხრილს: V = 5, ხოლო X = ?');
    wireChoice('e2-q-v', 5, 'era2_v', 'e2v-fb', 'ყოჩაღ! V ნიშნავს 5-ს! (+10 ქულა)', 'მინიშნება: ხელზე 5 თითი გვაქვს და გაშლილი თითებიც V-ს ჰგავს!');
    wireChoice('e2-q-seq', 3, 'era2_seq', 'e2s-fb', 'ზუსტად! 0, 1, 2, 3, 4! (+10 ქულა)', 'მინიშნება: დაითვალე 0-დან 4-მდე: 0, 1, 2, ...');
  }

  // =========================================================
  // ERA 3: აბაკი და პირველი გამომთვლელი საშუალებები
  // =========================================================
  function renderEra3(container, app) {
    // 2 rows of 5 beads = 10 total beads. Each bead moves left (0) or right (1).
    let rows = [
      [false, false, false, false, false],
      [false, false, false, false, false]
    ];
    const rowColors = [
      ['bead-red', 'bead-red', 'bead-blue', 'bead-blue', 'bead-yellow'],
      ['bead-green', 'bead-green', 'bead-purple', 'bead-purple', 'bead-yellow']
    ];
    let step = app.isTaskDone('era3_5') && !app.isTaskDone('era3_8') ? 2 : 1;

    function getActiveCount() {
      return rows.flat().filter(Boolean).length;
    }

    function renderAbacus() {
      const target = step === 1 ? 5 : 8;
      const targetEl = document.getElementById('abacus-target');
      if (targetEl) {
        targetEl.textContent = step === 1
          ? '🎯 დავალება 1: მძივების მარჯვნივ გადაადგილებით მიიღე რიცხვი 5!'
          : '🎯 დავალება 2: ახლა მძივების გადაადგილებით მიიღე რიცხვი 8!';
      }

      const frame = document.getElementById('abacus-frame');
      if (!frame) return;
      frame.innerHTML = rows.map((row, rIdx) => {
        const leftBeads = [];
        const rightBeads = [];
        row.forEach((isRight, bIdx) => {
          const beadBtn = `<button type="button" class="abacus-bead ${rowColors[rIdx][bIdx]}" data-r="${rIdx}" data-b="${bIdx}" aria-label="მძივი"></button>`;
          if (isRight) rightBeads.push(beadBtn);
          else leftBeads.push(beadBtn);
        });
        return `
          <div class="abacus-row">
            <div class="abacus-rod"></div>
            <div class="abacus-side-left">${leftBeads.join('')}</div>
            <div class="abacus-side-right">${rightBeads.join('')}</div>
          </div>
        `;
      }).join('');

      document.getElementById('abacus-count').textContent = String(getActiveCount());

      frame.querySelectorAll('.abacus-bead').forEach((bead) => {
        bead.addEventListener('click', () => {
          const r = Number(bead.dataset.r);
          const b = Number(bead.dataset.b);
          rows[r][b] = !rows[r][b];
          AudioEngine.playBead();
          renderAbacus();
        });
      });

      const statusEl = document.getElementById('e3-status');
      if (statusEl) {
        const bothDone = app.isTaskDone('era3_5') && app.isTaskDone('era3_8');
        statusEl.textContent = bothDone ? '✅ შესრულებულია' : `დავალება ${step} / 2 (მიზანი: ${target})`;
        if (bothDone) statusEl.classList.add('done');
      }
    }

    container.innerHTML = `
      <div class="stage-card">
        <div class="era-header">
          <div>
            <span class="era-tag">🧮 მესამე ეპოქა • ძველი მსოფლიო</span>
            <h1 class="era-title">აბაკი და პირველი გამომთვლელი საშუალებები</h1>
          </div>
        </div>

        <div class="era-content-grid">
          <div class="illustration-box">
            <img class="illustration-img" src="assets/images/era3-abacus.jpg" alt="ფერადი ხის აბაკი (საანგარიშო)" />
            <div class="illustration-caption">აბაკი — უძველესი საანგარიშო ფერადი მძივებით</div>
          </div>
          <div>
            <div class="story-box">
              <p>ადამიანებმა დათვლის გასამარტივებლად შექმნეს სპეციალური ხელსაწყოები. ერთ-ერთი მათგანი იყო ${termBtn('abacus', 'აბაკი')} — საანგარიშო, რომლის დახმარებითაც ადამიანები შეკრებასა და გამოკლებას ასრულებდნენ.</p>
            </div>
            ${Mascot.renderGuide('დააწკაპუნე მძივებს აბაკზე, რომ ისინი მარჯვენა მხარეს გადაიტანო. ჯერ 5 მძივი გადაიტანე, შემდეგ კი — 8!')}
          </div>
        </div>

        <div class="activity-box">
          <div class="activity-header">
            <h2 class="activity-title" id="abacus-target">🎯 დავალება 1: მძივების გადაადგილებით მიიღე რიცხვი 5!</h2>
            <span id="e3-status" class="activity-status">დავალება 1 / 2</span>
          </div>
          <div class="abacus-frame" id="abacus-frame"></div>
          <div class="abacus-counter-bar">
            <div class="abacus-readout">მარჯვნივ გადატანილი მძივები: <span id="abacus-count">0</span></div>
            <div style="display:flex; gap:10px; flex-wrap:wrap;">
              <button type="button" id="abacus-reset" class="btn btn-secondary">🔄 გასუფთავება</button>
              <button type="button" id="abacus-check" class="btn btn-primary">✅ შემოწმება</button>
            </div>
          </div>
          ${feedbackHtml('e3-fb')}
        </div>
      </div>
    `;

    renderAbacus();

    document.getElementById('abacus-reset').addEventListener('click', () => {
      AudioEngine.playClick();
      rows = [
        [false, false, false, false, false],
        [false, false, false, false, false]
      ];
      renderAbacus();
    });

    document.getElementById('abacus-check').addEventListener('click', () => {
      const count = getActiveCount();
      const target = step === 1 ? 5 : 8;
      if (count === target) {
        if (step === 1) {
          app.awardTask('era3_5', 15);
          showFeedback('e3-fb', true, 'ყოჩაღ! ზუსტად 5 მძივი მიიღე! (+15 ქულა) ახლა სცადე 8-ის მიღება!');
          step = 2;
          rows = [
            [false, false, false, false, false],
            [false, false, false, false, false]
          ];
          renderAbacus();
        } else {
          app.awardTask('era3_8', 20);
          app.completeStage('era3');
          showFeedback('e3-fb', true, 'შესანიშნავია! 8 მძივიც ზუსტად მიიღე! (+20 ქულა) შენ აბაკის ოსტატი ხარ!');
          renderAbacus();
        }
      } else {
        AudioEngine.playError();
        const diffHint = count < target
          ? `ახლა გაქვს ${count} მძივი. კიდევ ${target - count} მძივი გადაიტანე მარჯვნივ!`
          : `ახლა გაქვს ${count} მძივი. ${count - target} მძივი დააბრუნე მარცხნივ!`;
        showFeedback('e3-fb', false, `მინიშნება: ${diffHint}`);
      }
    });
  }

  // =========================================================
  // ERA 4: პირველი გამომთვლელი მანქანები
  // =========================================================
  function renderEra4(container, app) {
    let w1 = 2;
    let w2 = 3;

    function updateWheelDisplay() {
      const el1 = document.getElementById('wheel-1');
      const el2 = document.getElementById('wheel-2');
      const sumEl = document.getElementById('wheel-sum');
      if (el1) el1.textContent = String(w1);
      if (el2) el2.textContent = String(w2);
      if (sumEl) sumEl.textContent = String(w1 + w2);
    }

    container.innerHTML = `
      <div class="stage-card">
        <div class="era-header">
          <div>
            <span class="era-tag">⚙️ მეოთხე ეპოქა • 1642 – მე-19 საუკუნე</span>
            <h1 class="era-title">პირველი გამომთვლელი მანქანები</h1>
          </div>
        </div>

        <div class="dual-cards">
          <div class="inventor-card">
            <img src="assets/images/era4-pascal.jpg" alt="ბლეზ პასკალი და მისი მექანიკური კალკულატორი" />
            <h3>⚙️ ბლეზ პასკალი (1642 წელი)</h3>
            <p>1642 წელს ფრანგმა გამომგონებელმა <strong>ბლეზ პასკალმა</strong> შექმნა ${termBtn('mechanical', 'მექანიკური გამომთვლელი მანქანა')}. მას შეეძლო რიცხვების შეკრება და გამოკლება. ეს მნიშვნელოვანი ნაბიჯი იყო კომპიუტერის შექმნის გზაზე.</p>
          </div>
          <div class="inventor-card">
            <img src="assets/images/era4-babbage.jpg" alt="ჩარლზ ბებიჯი და ანალიტიკური მანქანა" />
            <h3>📐 ჩარლზ ბებიჯი (მე-19 საუკუნე)</h3>
            <p>მე-19 საუკუნეში <strong>ჩარლზ ბებიჯმა</strong> შექმნა რთული გამომთვლელი მანქანების პროექტები. მისი ${termBtn('analytical', 'ანალიტიკური მანქანის')} იდეა თანამედროვე კომპიუტერის ერთ-ერთ მნიშვნელოვან წინამორბედად ითვლება.</p>
          </div>
        </div>

        ${Mascot.renderGuide('გადაატრიალე პასკალის კბილანებიანი ბორბლები და შეკრიბე რიცხვები, შემდეგ კი უპასუხე შეკითხვას!')}

        <div class="activity-box">
          <div class="activity-header">
            <h2 class="activity-title">⚙️ პასკალის კალკულატორის ბორბლები (საცდელი ლაბორატორია)</h2>
          </div>
          <div class="pascal-wheel-box">
            <div style="text-align:center;">
              <button type="button" class="arrow-btn" id="w1-up">▲</button>
              <div class="wheel-digit" id="wheel-1">2</div>
              <button type="button" class="arrow-btn" id="w1-dn">▼</button>
            </div>
            <span style="font-size:2rem; font-weight:900;">+</span>
            <div style="text-align:center;">
              <button type="button" class="arrow-btn" id="w2-up">▲</button>
              <div class="wheel-digit" id="wheel-2">3</div>
              <button type="button" class="arrow-btn" id="w2-dn">▼</button>
            </div>
            <span style="font-size:2rem; font-weight:900;">=</span>
            <div class="wheel-digit" style="background:#065f46; color:#fff;" id="wheel-sum">5</div>
          </div>

          <p style="margin-top: 20px;"><strong>🎯 შეკითხვა: რომელი ქმედებების შესრულება შეეძლო ბლეზ პასკალის 1642 წლის მანქანას?</strong></p>
          <div class="choice-grid" id="e4-choices">
            <button type="button" class="choice-btn" data-ok="0">მხოლოდ ხატვა</button>
            <button type="button" class="choice-btn" data-ok="1">შეკრება და გამოკლება</button>
            <button type="button" class="choice-btn" data-ok="0">ვიდეოების ჩვენება</button>
          </div>
          ${feedbackHtml('e4-fb')}
        </div>
      </div>
    `;

    document.getElementById('w1-up').addEventListener('click', () => { w1 = (w1 + 1) % 10; AudioEngine.playClick(); updateWheelDisplay(); });
    document.getElementById('w1-dn').addEventListener('click', () => { w1 = (w1 + 9) % 10; AudioEngine.playClick(); updateWheelDisplay(); });
    document.getElementById('w2-up').addEventListener('click', () => { w2 = (w2 + 1) % 10; AudioEngine.playClick(); updateWheelDisplay(); });
    document.getElementById('w2-dn').addEventListener('click', () => { w2 = (w2 + 9) % 10; AudioEngine.playClick(); updateWheelDisplay(); });

    container.querySelectorAll('#e4-choices .choice-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.ok === '1') {
          btn.classList.add('correct');
          app.awardTask('era4_quiz', 15);
          app.completeStage('era4');
          showFeedback('e4-fb', true, 'ზუსტად! პასკალის მექანიკურ მანქანას შეკრება და გამოკლება შეეძლო! (+15 ქულა)');
        } else {
          btn.classList.add('wrong');
          AudioEngine.playError();
          showFeedback('e4-fb', false, 'მინიშნება: ეს იყო პირველი მექანიკური კალკულატორი! რას აკეთებს კალკულატორი?');
          setTimeout(() => btn.classList.remove('wrong'), 450);
        }
      });
    });
  }

  // =========================================================
  // ERA 5: როგორ გაჩნდა პირველი კომპიუტერები?
  // =========================================================
  function renderEra5(container, app) {
    container.innerHTML = `
      <div class="stage-card">
        <div class="era-header">
          <div>
            <span class="era-tag">🏢 მეხუთე ეპოქა • მე-20 საუკუნე (1945 წ.)</span>
            <h1 class="era-title">როგორ გაჩნდა პირველი კომპიუტერები?</h1>
          </div>
        </div>

        <div class="era-content-grid">
          <div class="illustration-box">
            <img class="illustration-img" src="assets/images/era5-eniac.svg" alt="ENIAC - ოთახის ზომის პირველი ელექტრონული კომპიუტერი" />
            <div class="illustration-caption">ENIAC (1945 წ.) — უზარმაზარი ელექტრონული კომპიუტერი, რომელიც მთელ ოთახს იკავებდა</div>
          </div>
          <div>
            <div class="story-box">
              <p>მე-20 საუკუნეში შეიქმნა პირველი ელექტრონული კომპიუტერები. ერთ-ერთი ცნობილი კომპიუტერი იყო ${termBtn('eniac', 'ENIAC')}.</p>
              <p>ის უზარმაზარი იყო და მთელ ოთახს იკავებდა. თანამედროვე კომპიუტერებისგან განსხვავებით, მისი გამოყენება რთული იყო.</p>
              <p>კომპიუტერების განვითარებასთან ერთად ადამიანები ცდილობდნენ მათ დაპატარავებას, აჩქარებასა და გაუმჯობესებას.</p>
            </div>
            ${Mascot.renderGuide('წარმოიდგინე კომპიუტერი, რომელიც შენი საკლასო ოთახის ზომისაა! დღეს კი უფრო ძლიერი კომპიუტერი ჯიბეშიც ეტევა!')}
          </div>
        </div>

        <div class="activity-box">
          <div class="activity-header">
            <h2 class="activity-title">🎯 შეკითხვა: რით გამოირჩეოდა ENIAC?</h2>
            <span id="e5-status" class="activity-status ${app.isTaskDone('era5_quiz') ? 'done' : ''}">${app.isTaskDone('era5_quiz') ? '✅ შესრულებულია' : 'უპასუხე'}</span>
          </div>
          <div class="choice-grid" id="e5-choices">
            <button type="button" class="choice-btn" data-ok="0">ჯიბეში ეტეოდა</button>
            <button type="button" class="choice-btn" data-ok="1">უზარმაზარი იყო და მთელ ოთახს იკავებდა</button>
            <button type="button" class="choice-btn" data-ok="0">ხის მძივებისგან შედგებოდა</button>
          </div>
          ${feedbackHtml('e5-fb')}
        </div>
      </div>
    `;

    container.querySelectorAll('#e5-choices .choice-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.ok === '1') {
          btn.classList.add('correct');
          app.awardTask('era5_quiz', 15);
          app.completeStage('era5');
          document.getElementById('e5-status').textContent = '✅ შესრულებულია';
          document.getElementById('e5-status').classList.add('done');
          showFeedback('e5-fb', true, 'მართალია! ENIAC მართლაც გიგანტური იყო და მთელ ოთახს იკავებდა! (+15 ქულა)');
        } else {
          btn.classList.add('wrong');
          AudioEngine.playError();
          showFeedback('e5-fb', false, 'მინიშნება: დააკვირდი სურათს — ადამიანები კომპიუტერის გიგანტური კარადების წინ დგანან!');
          setTimeout(() => btn.classList.remove('wrong'), 450);
        }
      });
    });
  }

  // =========================================================
  // ERA 6: კომპიუტერის ენა: 0 და 1
  // =========================================================
  function renderEra6(container, app) {
    let bulb0On = false;
    let bulb1On = true;
    const picked = new Set();

    const binaryStreamCols = Array.from({ length: 8 }, () =>
      `<div class="binary-col">${['0', '1', '1', '0', '1', '0', '0', '1'].map((n) => `<span>${n}</span>`).join('')}</div>`
    ).join('');

    container.innerHTML = `
      <div class="stage-card">
        <div class="era-header">
          <div>
            <span class="era-tag">💡 მეექვსე ეპოქა • ციფრული კოდი</span>
            <h1 class="era-title">კომპიუტერის ენა: 0 და 1</h1>
          </div>
        </div>

        <div class="binary-hero-banner">
          <div class="binary-stream" aria-hidden="true">${binaryStreamCols}</div>
          <div style="position:relative; z-index:2;">
            <div style="font-size:3rem; font-weight:900; letter-spacing:8px;">01001001</div>
            <p style="margin:6px 0 0; font-size:1.15rem; font-weight:700;">კომპიუტერის ენა — ორობითი სისტემა</p>
          </div>
        </div>

        <div class="story-box" style="margin-top: 18px;">
          <p>იცოდით, რომ კომპიუტერი ინფორმაციას <strong>0-ისა და 1-ის</strong> საშუალებით ამუშავებს? ამ სისტემას ${termBtn('binary', 'ორობითი სისტემა')} ეწოდება. კომპიუტერი ელექტრონული სიგნალების გამოყენებით მუშაობს და ინფორმაციას ამგვარად წარმოადგენს.</p>
          <p><em>ეს მხოლოდ მარტივი წარმოდგენაა — კომპიუტერის შიგნით ინფორმაცია უფრო რთული წესებით მუშავდება.</em></p>
        </div>

        <div class="switch-demo-grid">
          <button type="button" class="switch-card ${bulb0On ? 'is-on' : ''}" id="sw-0">
            <span class="bulb-icon" id="bulb-0">⚫</span>
            <strong style="font-size:1.35rem;">0 — გამორთული მდგომარეობა</strong>
            <p style="margin:6px 0 0; color:#475569;">როცა სიგნალი არ არის (ნათურა ჩამქრალია)</p>
          </button>
          <button type="button" class="switch-card ${bulb1On ? 'is-on' : ''}" id="sw-1">
            <span class="bulb-icon" id="bulb-1">💡</span>
            <strong style="font-size:1.35rem;">1 — ჩართული მდგომარეობა</strong>
            <p style="margin:6px 0 0; color:#92400e;">როცა სიგნალი არის (ნათურა ანთია)</p>
          </button>
        </div>

        <div class="activity-box">
          <div class="activity-header">
            <h2 class="activity-title">🎯 თამაში: ამოიცანი კომპიუტერის ორობითი ენის ნიშნები!</h2>
            <span id="e6-status" class="activity-status ${app.isTaskDone('era6_binary') ? 'done' : ''}">${app.isTaskDone('era6_binary') ? '✅ შესრულებულია' : 'აირჩიე სწორი ნიშნები'}</span>
          </div>
          <p>ქვემოთ მოცემულია ოთხი ციფრი. დააწკაპუნე მხოლოდ იმ ნიშნებს, რომლებიც კომპიუტერის ორობითი ენის ნაწილია, შემდეგ დააჭირე „შემოწმებას“:</p>
          <div class="choice-grid" id="e6-choices">
            ${[0, 1, 2, 3].map((d) => `<button type="button" class="choice-btn" data-val="${d}">${d}</button>`).join('')}
          </div>
          <div style="margin-top: 14px;">
            <button type="button" id="e6-check" class="btn btn-primary">✅ შემოწმება</button>
          </div>
          ${feedbackHtml('e6-fb')}
        </div>
      </div>
    `;

    document.getElementById('sw-0').addEventListener('click', () => {
      AudioEngine.playClick();
      const el = document.getElementById('sw-0');
      el.classList.toggle('is-on');
      document.getElementById('bulb-0').textContent = el.classList.contains('is-on') ? '💡' : '⚫';
    });

    document.getElementById('sw-1').addEventListener('click', () => {
      AudioEngine.playClick();
      const el = document.getElementById('sw-1');
      el.classList.toggle('is-on');
      document.getElementById('bulb-1').textContent = el.classList.contains('is-on') ? '💡' : '⚫';
    });

    container.querySelectorAll('#e6-choices .choice-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        AudioEngine.playClick();
        const val = Number(btn.dataset.val);
        if (picked.has(val)) {
          picked.delete(val);
          btn.classList.remove('selected');
        } else {
          picked.add(val);
          btn.classList.add('selected');
        }
      });
    });

    document.getElementById('e6-check').addEventListener('click', () => {
      if (picked.size === 2 && picked.has(0) && picked.has(1)) {
        app.awardTask('era6_binary', 15);
        app.completeStage('era6');
        document.getElementById('e6-status').textContent = '✅ შესრულებულია';
        document.getElementById('e6-status').classList.add('done');
        showFeedback('e6-fb', true, 'ბრავო! კომპიუტერის ორობითი ენა მხოლოდ 0-ს და 1-ს იყენებს! (+15 ქულა)');
      } else {
        AudioEngine.playError();
        showFeedback('e6-fb', false, 'მინიშნება: ორობით სისტემაში მხოლოდ ორი ნიშანია — გამორთული (0) და ჩართული (1). სცადე ხელახლა!');
      }
    });
  }

  // =========================================================
  // ERA 7: პერსონალური კომპიუტერები
  // =========================================================
  function renderEra7(container, app) {
    container.innerHTML = `
      <div class="stage-card">
        <div class="era-header">
          <div>
            <span class="era-tag">🖥️ მეშვიდე ეპოქა • 1970–1990-იანი წლები</span>
            <h1 class="era-title">პერსონალური კომპიუტერები</h1>
          </div>
        </div>

        <div class="era-content-grid">
          <div class="illustration-box">
            <img class="illustration-img" src="assets/images/era7-pc-retro.jpg" alt="1980-იანი და 1990-იანი წლების პერსონალური კომპიუტერები" />
            <div class="illustration-caption">მარცხნივ: 1980-იანი წლების კომპიუტერი • მარჯვნივ: 1990-იანი წლების ფერადი კომპიუტერი</div>
          </div>
          <div>
            <div class="story-box">
              <p>კომპიუტერები თანდათან დაპატარავდა. ისინი სახლებში, სკოლებსა და ოფისებში გამოჩნდა.</p>
              <p>ადამიანებს უკვე შეეძლოთ ტექსტების წერა, ხატვა, თამაშების თამაში და ინფორმაციის მოძიება. ეს იყო პირველი ${termBtn('pc', 'პერსონალური კომპიუტერები')}.</p>
            </div>
            ${Mascot.renderGuide('შეადარე 1980-იანი და 1990-იანი წლების კომპიუტერები დღევანდელ მოწყობილობებს!')}
          </div>
        </div>

        <div class="compare-grid">
          <div class="compare-card">
            <h3>📟 1970–1980-იანი წლები</h3>
            <p>დიდი ყუთი, მწვანე ან შავ-თეთრი ეკრანი, კლავიატურა და დისკეტები.</p>
          </div>
          <div class="compare-card">
            <h3>🖥️ 1990-იანი წლები</h3>
            <p>ფერადი ეკრანი, კომპიუტერული თაგვი (მაუსი), ხატვა, მუსიკა და პირველი ინტერნეტი.</p>
          </div>
          <div class="compare-card highlight">
            <h3>💻 თანამედროვე მოწყობილობები</h3>
            <p>ძალიან თხელი, მსუბუქი, სენსორული ეკრანით, სწრაფი ინტერნეტითა და უზარმაზარი მეხსიერებით!</p>
          </div>
        </div>

        <div class="activity-box">
          <div class="activity-header">
            <h2 class="activity-title">🎯 სწრაფი შემოწმება</h2>
          </div>
          <p><strong>რატომ გახდა პერსონალური კომპიუტერები ასეთი პოპულარული სახლებსა და სკოლებში?</strong></p>
          <div class="choice-grid" id="e7-choices">
            <button type="button" class="choice-btn" data-ok="0">იმიტომ, რომ მთელ ოთახს იკავებდა</button>
            <button type="button" class="choice-btn" data-ok="1">დაპატარავდა და ადამიანებს წერა, ხატვა და თამაში შეეძლოთ</button>
            <button type="button" class="choice-btn" data-ok="0">მხოლოდ რომაულ ციფრებს წერდა</button>
          </div>
          ${feedbackHtml('e7-fb')}
        </div>
      </div>
    `;

    container.querySelectorAll('#e7-choices .choice-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.ok === '1') {
          btn.classList.add('correct');
          app.awardTask('era7_quiz', 15);
          app.completeStage('era7');
          showFeedback('e7-fb', true, 'ზუსტად ასეა! კომპიუტერები დაპატარავდა და ყველასთვის სასარგებლო გახდა! (+15 ქულა)');
        } else {
          btn.classList.add('wrong');
          AudioEngine.playError();
          showFeedback('e7-fb', false, 'მინიშნება: მაგიდაზე დასადგმელი კომპიუტერით ხალხი წერდა, ხატავდა და სწავლობდა!');
          setTimeout(() => btn.classList.remove('wrong'), 450);
        }
      });
    });
  }

  // =========================================================
  // ERA 8: თანამედროვე ტექნოლოგიები
  // =========================================================
  function renderEra8(container, app) {
    const pickedIdeas = new Set();

    container.innerHTML = `
      <div class="stage-card">
        <div class="era-header">
          <div>
            <span class="era-tag">🤖 მერვე ეპოქა • დღევანდელი სამყარო</span>
            <h1 class="era-title">თანამედროვე ტექნოლოგიები</h1>
          </div>
        </div>

        <div class="era-content-grid">
          <div class="illustration-box">
            <img class="illustration-img" src="assets/images/era8-modern.svg" alt="ლეპტოპი, პლანშეტი, სმარტფონი და რობოტი" />
            <div class="illustration-caption">ლეპტოპები, პლანშეტები, სმარტფონები და ჭკვიანი რობოტები</div>
          </div>
          <div>
            <div class="story-box">
              <p>დღეს კომპიუტერები ყველგან გვხვდება. ისინი გვეხმარებიან სწავლაში, მუშაობაში, კომუნიკაციასა და შემოქმედებაში.</p>
              <p>თანამედროვე ტექნოლოგიებს შორის არის ${termBtn('ai', 'ხელოვნური ინტელექტიც')}, რომელსაც შეუძლია ინფორმაციის გაანალიზება და სხვადასხვა დავალების შესრულებაში დახმარება.</p>
            </div>
            ${Mascot.renderGuide('ახლა შენი აზრი მაინტერესებს! აირჩიე პასუხები ქვემოთ მოცემულ კითხვებზე — ეს დაგეხმარება მკვლევარი გახდე!')}
          </div>
        </div>

        <div class="activity-box">
          <div class="activity-header">
            <h2 class="activity-title">💬 ვიმსჯელოთ რობოტ ბიტთან ერთად!</h2>
            <span id="e8-status" class="activity-status ${app.isTaskDone('era8_reflect') ? 'done' : ''}">${app.isTaskDone('era8_reflect') ? '✅ შესრულებულია' : 'აირჩიე იდეები'}</span>
          </div>

          <p><strong>1. სად იყენებთ კომპიუტერს?</strong> (აირჩიე ერთი ან მეტი)</p>
          <div class="idea-chip-list">
            ${['📚 სწავლაში', '🎨 ხატვაში', '🎮 თამაშში', '👨‍👩‍👧‍👦 ოჯახთან საუბარში', '🎵 მუსიკის მოსმენაში'].map((t, i) =>
              `<button type="button" class="idea-chip" data-group="1" data-id="g1-${i}">${t}</button>`
            ).join('')}
          </div>

          <p style="margin-top:16px;"><strong>2. რა განსხვავებაა ძველ და თანამედროვე კომპიუტერებს შორის?</strong></p>
          <div class="idea-chip-list">
            ${['📏 ახლები ბევრად პატარაა', '⚡ ბევრად სწრაფია', '🎒 თან წაღება შეიძლება', '🖐️ სენსორული ეკრანი აქვს'].map((t, i) =>
              `<button type="button" class="idea-chip" data-group="2" data-id="g2-${i}">${t}</button>`
            ).join('')}
          </div>

          <p style="margin-top:16px;"><strong>3. როგორი იქნება კომპიუტერი მომავალში?</strong></p>
          <div class="idea-chip-list">
            ${['🚀 კოსმოსში იფრენს', '🤖 ჭკვიანი დამხმარე რობოტი იქნება', '🕶️ სათვალის ზომის გახდება', '🌍 ბუნებას დაიცავს'].map((t, i) =>
              `<button type="button" class="idea-chip" data-group="3" data-id="g3-${i}">${t}</button>`
            ).join('')}
          </div>

          <div style="margin-top: 16px;">
            <button type="button" id="e8-confirm" class="btn btn-success">✨ გავუზიარო ჩემი იდეები ბიტს!</button>
          </div>
          ${feedbackHtml('e8-fb')}
        </div>
      </div>
    `;

    container.querySelectorAll('.idea-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        AudioEngine.playClick();
        chip.classList.toggle('picked');
        const id = chip.dataset.id;
        if (pickedIdeas.has(id)) pickedIdeas.delete(id);
        else pickedIdeas.add(id);
      });
    });

    document.getElementById('e8-confirm').addEventListener('click', () => {
      if (pickedIdeas.size >= 3) {
        app.awardTask('era8_reflect', 15);
        app.completeStage('era8');
        document.getElementById('e8-status').textContent = '✅ შესრულებულია';
        document.getElementById('e8-status').classList.add('done');
        showFeedback('e8-fb', true, 'რა მშვენიერი იდეებია! ახლა დროა შევაჯამოთ ჩვენი ცოდნა 5 მხიარული თამაშით! (+15 ქულა)');
      } else {
        AudioEngine.playError();
        showFeedback('e8-fb', false, 'მინიშნება: აირჩიე მინიმუმ 3 ბარათი კითხვებიდან, რომ გაუზიარო ბიტს!');
      }
    });
  }

  // Shared Arcade Tabs Header for Summary Games 1–5
  function arcadeHeaderHtml(activeId, app) {
    const tabs = [
      { id: 'game1', label: '1. დროის ხაზი' },
      { id: 'game2', label: '2. მოწყობილობა' },
      { id: 'game3', label: '3. რომაული ციფრები' },
      { id: 'game4', label: '4. კომპიუტერის ენა' },
      { id: 'game5', label: '5. მართალია თუ არა?' }
    ];
    return `
      <div class="games-tabs">
        ${tabs.map((t) => {
          const isActive = t.id === activeId;
          const isDone = app.isStageCompleted(t.id);
          const isUnlocked = app.canAccessStage(t.id);
          const icon = isDone ? '✅ ' : !isUnlocked ? '🔒 ' : '';
          return `<button type="button" class="game-tab ${isActive ? 'active' : ''} ${isDone ? 'completed' : ''} ${!isUnlocked ? 'locked' : ''}" data-goto="${t.id}" ${!isUnlocked ? 'disabled' : ''}>${icon}${t.label}</button>`;
        }).join('')}
      </div>
    `;
  }

  function wireArcadeTabs(container, app) {
    container.querySelectorAll('.game-tab:not([disabled])').forEach((tab) => {
      tab.dataset.wired = '1';
      tab.addEventListener('click', () => {
        app.goToStage(tab.dataset.goto, false);
      });
    });
  }

  // =========================================================
  // SUMMARY GAME 1: დაალაგე დროის მიხედვით
  // =========================================================
  function renderGame1(container, app) {
    let items = shuffle(GameData.TIMELINE_ITEMS);
    // Ensure not already completely sorted
    if (items.every((item, idx) => item.order === idx + 1)) {
      [items[0], items[1]] = [items[1], items[0]];
    }
    let dragIdx = null;

    function drawList() {
      const listEl = document.getElementById('sort-list');
      if (!listEl) return;
      listEl.innerHTML = items.map((item, idx) => `
        <div class="sort-item" draggable="true" data-idx="${idx}">
          <div class="sort-item-left">
            <span class="sort-num">${idx + 1}</span>
            <span style="font-size:1.5rem;">${item.icon}</span>
            <span>${item.title}</span>
          </div>
          <div class="sort-arrows">
            <button type="button" class="arrow-btn move-up" data-idx="${idx}" ${idx === 0 ? 'disabled' : ''} title="ზემოთ აწევა">⬆️</button>
            <button type="button" class="arrow-btn move-dn" data-idx="${idx}" ${idx === items.length - 1 ? 'disabled' : ''} title="ქვემოთ ჩაწევა">⬇️</button>
          </div>
        </div>
      `).join('');

      listEl.querySelectorAll('.move-up').forEach((b) => {
        b.addEventListener('click', () => {
          const i = Number(b.dataset.idx);
          if (i > 0) {
            [items[i - 1], items[i]] = [items[i], items[i - 1]];
            AudioEngine.playClick();
            drawList();
          }
        });
      });

      listEl.querySelectorAll('.move-dn').forEach((b) => {
        b.addEventListener('click', () => {
          const i = Number(b.dataset.idx);
          if (i < items.length - 1) {
            [items[i + 1], items[i]] = [items[i], items[i + 1]];
            AudioEngine.playClick();
            drawList();
          }
        });
      });

      listEl.querySelectorAll('.sort-item').forEach((el) => {
        el.addEventListener('dragstart', () => {
          dragIdx = Number(el.dataset.idx);
          el.classList.add('dragging');
        });
        el.addEventListener('dragend', () => el.classList.remove('dragging'));
        el.addEventListener('dragover', (e) => e.preventDefault());
        el.addEventListener('drop', (e) => {
          e.preventDefault();
          const targetIdx = Number(el.dataset.idx);
          if (dragIdx !== null && dragIdx !== targetIdx) {
            const moved = items.splice(dragIdx, 1)[0];
            items.splice(targetIdx, 0, moved);
            AudioEngine.playClick();
            drawList();
          }
          dragIdx = null;
        });
      });
    }

    container.innerHTML = `
      <div class="stage-card">
        ${arcadeHeaderHtml('game1', app)}
        <div class="era-header">
          <div>
            <span class="era-tag">⏳ შემაჯამებელი თამაში 1</span>
            <h1 class="era-title">დაალაგე დროის მიხედვით</h1>
          </div>
        </div>
        <p>დაალაგე გამოგონებები უძველესიდან (ზემოთ) ყველაზე თანამედროვემდე (ქვემოთ) ისრების ან გადათრევის საშუალებით:</p>
        <div id="sort-list" class="timeline-sort-list"></div>
        <div style="display:flex; gap:12px; flex-wrap:wrap;">
          <button type="button" id="g1-check" class="btn btn-primary">✅ თანმიმდევრობის შემოწმება</button>
        </div>
        ${feedbackHtml('g1-fb')}
      </div>
    `;

    wireArcadeTabs(container, app);
    drawList();

    document.getElementById('g1-check').addEventListener('click', () => {
      const correctCount = items.filter((item, idx) => item.order === idx + 1).length;
      const rows = container.querySelectorAll('.sort-item');
      rows.forEach((row, idx) => {
        row.classList.toggle('correct-pos', items[idx].order === idx + 1);
      });

      if (correctCount === items.length) {
        app.awardTask('sum_game1', 25);
        app.completeStage('game1');
        showFeedback('g1-fb', true, 'სრულიად ზუსტია! კენჭებიდან თანამედროვე ლეპტოპამდე სწორი თანმიმდევრობა ააწყვე! (+25 ქულა)');
      } else {
        AudioEngine.playError();
        showFeedback('g1-fb', false, `მინიშნება: ${correctCount} ბარათი უკვე მწვანეა (სწორ ადგილზეა). სულ პირველი არის კენჭებით დათვლა, ბოლო — თანამედროვე ლეპტოპი. სცადე ხელახლა!`);
      }
    });
  }

  // =========================================================
  // SUMMARY GAME 2: გამოიცანი მოწყობილობა
  // =========================================================
  function renderGame2(container, app) {
    let qIdx = 0;

    function drawQuestion() {
      const q = GameData.DEVICE_QUIZ[qIdx];
      const box = document.getElementById('g2-box');
      if (!box) return;
      box.innerHTML = `
        <div class="era-content-grid">
          <div class="illustration-box">
            <img class="illustration-img" src="${q.img}" alt="გამოსაცნობი მოწყობილობა" />
          </div>
          <div>
            <p style="font-size:1.15rem; font-weight:800;">შეკითხვა ${qIdx + 1} / ${GameData.DEVICE_QUIZ.length}: ${q.question}</p>
            <div class="choice-grid" style="grid-template-columns: 1fr;">
              ${q.options.map((opt, idx) => `<button type="button" class="choice-btn" data-idx="${idx}">${opt}</button>`).join('')}
            </div>
            ${feedbackHtml('g2-fb')}
          </div>
        </div>
      `;

      box.querySelectorAll('.choice-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const pickedIdx = Number(btn.dataset.idx);
          if (pickedIdx === q.correct) {
            btn.classList.add('correct');
            AudioEngine.playSuccess();
            if (qIdx < GameData.DEVICE_QUIZ.length - 1) {
              showFeedback('g2-fb', true, 'ყოჩაღ! გადავიდეთ შემდეგ მოწყობილობაზე...');
              setTimeout(() => {
                qIdx++;
                drawQuestion();
              }, 900);
            } else {
              app.awardTask('sum_game2', 20);
              app.completeStage('game2');
              showFeedback('g2-fb', true, 'ბრავო! ყველა ისტორიული მოწყობილობა გამოიცანი! (+20 ქულა)');
            }
          } else {
            btn.classList.add('wrong');
            AudioEngine.playError();
            showFeedback('g2-fb', false, `${q.hint} სცადე ხელახლა!`);
            setTimeout(() => btn.classList.remove('wrong'), 450);
          }
        });
      });
    }

    container.innerHTML = `
      <div class="stage-card">
        ${arcadeHeaderHtml('game2', app)}
        <div class="era-header">
          <div>
            <span class="era-tag">🔍 შემაჯამებელი თამაში 2</span>
            <h1 class="era-title">გამოიცანი მოწყობილობა</h1>
          </div>
        </div>
        <div id="g2-box"></div>
      </div>
    `;

    wireArcadeTabs(container, app);
    drawQuestion();
  }

  // =========================================================
  // SUMMARY GAME 3: რომაული ციფრების გამოცანა
  // =========================================================
  function renderGame3(container, app) {
    const pairs = GameData.ROMAN_MAP.slice();
    const rightCol = shuffle(pairs);
    let selectedLeft = null;
    let matched = 0;

    container.innerHTML = `
      <div class="stage-card">
        ${arcadeHeaderHtml('game3', app)}
        <div class="era-header">
          <div>
            <span class="era-tag">🏛️ შემაჯამებელი თამაში 3</span>
            <h1 class="era-title">რომაული ციფრების გამოცანა</h1>
          </div>
          <span id="g3-status" class="activity-status">0 / 7 წყვილი</span>
        </div>
        <p>შეუსაბამე ყველა რომაული ციფრი (მარცხნივ) თანამედროვე რიცხვს (მარჯვნივ):</p>
        <div class="match-container">
          <div class="match-col" id="g3-left">
            ${pairs.map((p) => `<button type="button" class="match-item" data-val="${p.value}">${p.roman}</button>`).join('')}
          </div>
          <div class="match-col" id="g3-right">
            ${rightCol.map((p) => `<button type="button" class="match-item" data-val="${p.value}">${p.value}</button>`).join('')}
          </div>
        </div>
        ${feedbackHtml('g3-fb')}
      </div>
    `;

    wireArcadeTabs(container, app);

    container.querySelectorAll('#g3-left .match-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.classList.contains('matched')) return;
        AudioEngine.playClick();
        container.querySelectorAll('#g3-left .match-item').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        selectedLeft = btn;
      });
    });

    container.querySelectorAll('#g3-right .match-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.classList.contains('matched')) return;
        if (!selectedLeft) {
          showFeedback('g3-fb', false, 'ჯერ მარცხნივ აირჩიე რომაული ციფრი!');
          return;
        }
        if (selectedLeft.dataset.val === btn.dataset.val) {
          selectedLeft.classList.remove('active');
          selectedLeft.classList.add('matched');
          btn.classList.add('matched');
          selectedLeft = null;
          matched++;
          AudioEngine.playSuccess();
          document.getElementById('g3-status').textContent = `${matched} / 7 წყვილი`;
          if (matched === 7) {
            app.awardTask('sum_game3', 20);
            app.completeStage('game3');
            document.getElementById('g3-status').classList.add('done');
            showFeedback('g3-fb', true, 'შესანიშნავია! შვიდივე რომაული ციფრი უშეცდომოდ გამოიცანი! (+20 ქულა)');
          } else {
            showFeedback('g3-fb', true, 'ზუსტია! გააგრძელე.');
          }
        } else {
          AudioEngine.playError();
          btn.classList.add('wrong');
          showFeedback('g3-fb', false, 'მინიშნება: გაიხსენე — I=1, V=5, X=10, L=50, C=100, D=500, M=1000. სცადე ხელახლა!');
          setTimeout(() => btn.classList.remove('wrong'), 450);
        }
      });
    });
  }

  // =========================================================
  // SUMMARY GAME 4: კომპიუტერის ენა (იპოვე 0 და 1)
  // =========================================================
  function renderGame4(container, app) {
    const tiles = shuffle([0, 1, 0, 1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
    const totalBinary = 6;
    let found = 0;

    container.innerHTML = `
      <div class="stage-card">
        ${arcadeHeaderHtml('game4', app)}
        <div class="era-header">
          <div>
            <span class="era-tag">💾 შემაჯამებელი თამაში 4</span>
            <h1 class="era-title">კომპიუტერის ენა</h1>
          </div>
          <span id="g4-status" class="activity-status">ნაპოვნია: 0 / ${totalBinary}</span>
        </div>
        <p>სხვა ციფრებს შორის იპოვე და დააწკაპუნე ყველა <strong>0</strong> და <strong>1</strong> — კომპიუტერის ორობითი ენის ნიშნები!</p>
        <div class="binary-tiles-grid" id="g4-grid">
          ${tiles.map((n, i) => `<button type="button" class="binary-tile" data-val="${n}" data-idx="${i}">${n}</button>`).join('')}
        </div>
        ${feedbackHtml('g4-fb')}
      </div>
    `;

    wireArcadeTabs(container, app);

    container.querySelectorAll('.binary-tile').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.classList.contains('found')) return;
        const val = Number(btn.dataset.val);
        if (val === 0 || val === 1) {
          btn.classList.add('found');
          found++;
          AudioEngine.playBead();
          document.getElementById('g4-status').textContent = `ნაპოვნია: ${found} / ${totalBinary}`;
          if (found === totalBinary) {
            app.awardTask('sum_game4', 20);
            app.completeStage('game4');
            document.getElementById('g4-status').classList.add('done');
            showFeedback('g4-fb', true, 'ყოჩაღ! ყველა 0 და 1 იპოვე! კომპიუტერის ორობითი ენა შესანიშნავად იცი! (+20 ქულა)');
          }
        } else {
          btn.classList.add('wrong-tile');
          AudioEngine.playError();
          showFeedback('g4-fb', false, `მინიშნება: ${val} არ არის ორობითი ნიშანი! ეძებე მხოლოდ 0 და 1.`);
          setTimeout(() => btn.classList.remove('wrong-tile'), 450);
        }
      });
    });
  }

  // =========================================================
  // SUMMARY GAME 5: მართალია თუ არა?
  // =========================================================
  function renderGame5(container, app) {
    let idx = 0;

    function drawCard() {
      const item = GameData.TRUE_FALSE_QUESTIONS[idx];
      const box = document.getElementById('g5-box');
      if (!box) return;
      box.innerHTML = `
        <div class="activity-box" style="margin-top:0;">
          <div class="activity-header">
            <h2 class="activity-title">მტკიცება ${idx + 1} / ${GameData.TRUE_FALSE_QUESTIONS.length}</h2>
          </div>
          <p style="font-size:1.35rem; font-weight:900; color:#1e1b4b;">„${item.statement}“</p>
          <div class="choice-grid">
            <button type="button" class="choice-btn" data-ans="true">✅ მართალია</button>
            <button type="button" class="choice-btn" data-ans="false">❌ არ არის მართალი</button>
          </div>
          ${feedbackHtml('g5-fb')}
        </div>
      `;

      box.querySelectorAll('.choice-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const userAns = btn.dataset.ans === 'true';
          if (userAns === item.answer) {
            btn.classList.add('correct');
            AudioEngine.playSuccess();
            if (idx < GameData.TRUE_FALSE_QUESTIONS.length - 1) {
              showFeedback('g5-fb', true, `${item.explanation} გადავდივართ შემდეგზე...`);
              setTimeout(() => {
                idx++;
                drawCard();
              }, 1150);
            } else {
              app.awardTask('sum_game5', 25);
              app.completeStage('game5');
              showFeedback('g5-fb', true, `${item.explanation} გილოცავ! ყველა შემაჯამებელი თამაში დაასრულე — დააჭირე „შემდეგს“ სერტიფიკატის მისაღებად! (+25 ქულა)`);
            }
          } else {
            btn.classList.add('wrong');
            AudioEngine.playError();
            showFeedback('g5-fb', false, 'მინიშნება: დაფიქრდი ჩვენს მოგზაურობაზე და სცადე მეორე პასუხი!');
            setTimeout(() => btn.classList.remove('wrong'), 450);
          }
        });
      });
    }

    container.innerHTML = `
      <div class="stage-card">
        ${arcadeHeaderHtml('game5', app)}
        <div class="era-header">
          <div>
            <span class="era-tag">❓ შემაჯამებელი თამაში 5</span>
            <h1 class="era-title">მართალია თუ არა?</h1>
          </div>
        </div>
        <div id="g5-box"></div>
      </div>
    `;

    wireArcadeTabs(container, app);
    drawCard();
  }

  return {
    renderEra1,
    renderEra2,
    renderEra3,
    renderEra4,
    renderEra5,
    renderEra6,
    renderEra7,
    renderEra8,
    renderGame1,
    renderGame2,
    renderGame3,
    renderGame4,
    renderGame5
  };
})();
