// Pure Canvas 2D Certificate Generator (works reliably on both file:// and HTTP without CORS taint)
window.Certificate = (function () {
  function drawCertificate(canvas, studentName, score) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    // 1. Background gradient
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#fffbeb');
    bg.addColorStop(0.5, '#ffffff');
    bg.addColorStop(1, '#eff6ff');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // 2. Decorative outer & inner borders
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 14;
    ctx.strokeRect(18, 18, w - 36, h - 36);

    ctx.strokeStyle = '#4f46e5';
    ctx.lineWidth = 4;
    ctx.strokeRect(36, 36, w - 72, h - 72);

    // Corner stars
    drawStar(ctx, 64, 64, 18, '#f59e0b');
    drawStar(ctx, w - 64, 64, 18, '#f59e0b');
    drawStar(ctx, 64, h - 64, 18, '#10b981');
    drawStar(ctx, w - 64, h - 64, 18, '#10b981');

    // Subtle binary pattern in corners
    ctx.fillStyle = 'rgba(79, 70, 229, 0.08)';
    ctx.font = 'bold 24px monospace';
    ctx.textAlign = 'left';
    ctx.fillText('0 1 0 1 1 0', 60, 110);
    ctx.textAlign = 'right';
    ctx.fillText('1 0 1 0 0 1', w - 60, 110);

    // 3. Header Banner
    ctx.fillStyle = '#4f46e5';
    roundRect(ctx, w / 2 - 220, 62, 440, 56, 28);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 26px "Noto Sans Georgian", "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🏆 სერტიფიკატი 🏆', w / 2, 99);

    // 4. Main Certificate Statement
    ctx.fillStyle = '#d97706';
    ctx.font = '800 32px "Noto Sans Georgian", "Segoe UI", sans-serif';
    ctx.fillText('„მე კომპიუტერის ისტორიის მკვლევარი ვარ!“', w / 2, 168);

    // 5. Subtitle
    ctx.fillStyle = '#475569';
    ctx.font = '600 21px "Noto Sans Georgian", "Segoe UI", sans-serif';
    ctx.fillText('ეს ჯილდო გადაეცემა პატარა გამომგონებელს:', w / 2, 222);

    // 6. Student Name Box
    const displayName = (studentName && studentName.trim()) ? studentName.trim() : 'პატარა მკვლევარი';
    ctx.fillStyle = '#eef2ff';
    roundRect(ctx, w / 2 - 260, 244, 520, 74, 18);
    ctx.fill();
    ctx.strokeStyle = '#6366f1';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = '#1e1b4b';
    ctx.font = '900 34px "Noto Sans Georgian", "Segoe UI", sans-serif';
    ctx.fillText(displayName, w / 2, 293);

    // 7. Achievement text
    ctx.fillStyle = '#334155';
    ctx.font = '600 20px "Noto Sans Georgian", "Segoe UI", sans-serif';
    ctx.fillText('„კომპიუტერის დროის მანქანაში“ წარმატებული მოგზაურობისა და', w / 2, 358);
    ctx.fillText('კენჭებიდან ხელოვნურ ინტელექტამდე ისტორიის შესწავლისთვის!', w / 2, 390);

    // 8. Cute Mini Robot Mascot drawn in Canvas
    drawMiniRobot(ctx, 130, 465);

    // 9. Golden Seal + Score
    ctx.save();
    ctx.translate(w - 155, 480);
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(0, 0, 56, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.fillStyle = '#78350f';
    ctx.font = '900 22px "Noto Sans Georgian", "Segoe UI", sans-serif';
    ctx.fillText(`⭐ ${score}`, 0, -4);
    ctx.font = 'bold 16px "Noto Sans Georgian", "Segoe UI", sans-serif';
    ctx.fillText('ქულა', 0, 22);
    ctx.restore();

    // 10. Signature & Date footer
    const today = new Date();
    const dateStr = `${today.getDate().toString().padStart(2, '0')}.${(today.getMonth() + 1).toString().padStart(2, '0')}.${today.getFullYear()}`;

    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(260, 505);
    ctx.lineTo(440, 505);
    ctx.moveTo(490, 505);
    ctx.lineTo(650, 505);
    ctx.stroke();

    ctx.fillStyle = '#475569';
    ctx.font = 'bold 16px "Noto Sans Georgian", "Segoe UI", sans-serif';
    ctx.fillText('🤖 რობოტი ბიტი', 350, 530);
    ctx.fillText(`📅 ${dateStr}`, 570, 530);
  }

  function drawStar(ctx, cx, cy, r, color) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const a1 = (i * 2 * Math.PI) / 5 - Math.PI / 2;
      const a2 = a1 + Math.PI / 5;
      ctx.lineTo(cx + Math.cos(a1) * r, cy + Math.sin(a1) * r);
      ctx.lineTo(cx + Math.cos(a2) * (r * 0.45), cy + Math.sin(a2) * (r * 0.45));
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawMiniRobot(ctx, cx, cy) {
    ctx.save();
    ctx.translate(cx, cy);
    // Antenna
    ctx.strokeStyle = '#4f46e5';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, -48);
    ctx.lineTo(0, -32);
    ctx.stroke();
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(0, -52, 7, 0, Math.PI * 2);
    ctx.fill();
    // Head
    ctx.fillStyle = '#60a5fa';
    roundRect(ctx, -34, -32, 68, 50, 16);
    ctx.fill();
    ctx.strokeStyle = '#1e3a8a';
    ctx.lineWidth = 3;
    ctx.stroke();
    // Visor
    ctx.fillStyle = '#0f172a';
    roundRect(ctx, -24, -22, 48, 30, 10);
    ctx.fill();
    // Eyes
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(-10, -10, 4.5, 0, Math.PI * 2);
    ctx.arc(10, -10, 4.5, 0, Math.PI * 2);
    ctx.fill();
    // Smile
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, -4, 8, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
    // Body
    ctx.fillStyle = '#3b82f6';
    roundRect(ctx, -22, 22, 44, 28, 10);
    ctx.fill();
    ctx.strokeStyle = '#1e3a8a';
    ctx.stroke();
    ctx.restore();
  }

  function download(canvas, studentName) {
    if (!canvas) return;
    const cleanName = (studentName || 'mklevari').trim().replace(/[^a-zA-Z0-9\u10A0-\u10FF_-]+/g, '_');
    const url = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `sertifikati-${cleanName || 'mklevari'}.png`;
    link.href = url;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  return { drawCertificate, download };
})();
