// Cute animated SVG Robot Mascot ("ბიტი")
window.Mascot = (function () {
  function getRobotSvg(mood = 'happy') {
    let eyeHtml = `
      <circle cx="38" cy="48" r="5.5" fill="#38bdf8" />
      <circle cx="62" cy="48" r="5.5" fill="#38bdf8" />
      <circle cx="39.5" cy="46.5" r="2" fill="#ffffff" />
      <circle cx="63.5" cy="46.5" r="2" fill="#ffffff" />
    `;
    let mouthHtml = `<path d="M40 60 Q50 68 60 60" fill="none" stroke="#34d399" stroke-width="3.5" stroke-linecap="round"/>`;

    if (mood === 'excited' || mood === 'celebrating') {
      eyeHtml = `
        <path d="M32 49 Q38 42 44 49" fill="none" stroke="#facc15" stroke-width="4" stroke-linecap="round"/>
        <path d="M56 49 Q62 42 68 49" fill="none" stroke="#facc15" stroke-width="4" stroke-linecap="round"/>
      `;
      mouthHtml = `<path d="M38 57 Q50 70 62 57 Z" fill="#34d399"/>`;
    } else if (mood === 'thinking') {
      eyeHtml = `
        <circle cx="38" cy="48" r="5" fill="#38bdf8" />
        <path d="M56 48 L67 48" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
      `;
      mouthHtml = `<circle cx="52" cy="61" r="3.5" fill="#fbbf24"/>`;
    }

    return `
      <svg class="robot-svg" viewBox="0 0 100 105" aria-hidden="true">
        <line x1="50" y1="8" x2="50" y2="24" stroke="#4f46e5" stroke-width="4" stroke-linecap="round"/>
        <circle cx="50" cy="8" r="6" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
        <rect x="20" y="24" width="60" height="48" rx="18" fill="#60a5fa" stroke="#1e3a8a" stroke-width="3.5"/>
        <rect x="12" y="40" width="8" height="16" rx="4" fill="#f59e0b" stroke="#1e3a8a" stroke-width="2"/>
        <rect x="80" y="40" width="8" height="16" rx="4" fill="#f59e0b" stroke="#1e3a8a" stroke-width="2"/>
        <rect x="27" y="34" width="46" height="33" rx="10" fill="#0f172a"/>
        ${eyeHtml}
        ${mouthHtml}
        <rect x="30" y="75" width="40" height="22" rx="10" fill="#3b82f6" stroke="#1e3a8a" stroke-width="3.5"/>
        <circle cx="50" cy="86" r="6" fill="#fef08a"/>
      </svg>
    `;
  }

  function renderGuide(text, mood = 'happy') {
    return `
      <div class="robot-guide">
        <div class="robot-avatar">${getRobotSvg(mood)}</div>
        <div class="robot-speech">
          <span class="robot-name">🤖 რობოტი ბიტი — შენი მეგზური</span>
          <p class="robot-text">${text}</p>
        </div>
      </div>
    `;
  }

  return { getRobotSvg, renderGuide };
})();
