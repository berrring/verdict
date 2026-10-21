export function drawRadar(canvas, axes) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  const cx = w / 2, cy = h / 2 + 6;
  const r = Math.min(w, h) * 0.34;
  ctx.clearRect(0, 0, w, h);

  const n = axes.length;
  const angle = (i) => -Math.PI / 2 + (i * Math.PI * 2) / n;

  // Grid rings
  [0.25, 0.5, 0.75, 1.0].forEach((k) => {
    ctx.strokeStyle = '#D4D4D4'; ctx.lineWidth = 1; ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const a = angle(i); const px = cx + Math.cos(a) * r * k; const py = cy + Math.sin(a) * r * k;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.stroke();
  });

  // Spokes & labels
  ctx.font = 'bold 10px monospace'; ctx.fillStyle = '#0A0A0A'; ctx.textAlign = 'center';
  axes.forEach(([label], i) => {
    const a = angle(i);
    ctx.strokeStyle = '#E5E5E5'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); ctx.stroke();
    ctx.fillText(label.toUpperCase(), cx + Math.cos(a) * (r + 22), cy + Math.sin(a) * (r + 18));
  });

  // Risk polygon
  ctx.fillStyle = 'rgba(220, 38, 38, 0.16)';
  ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 2; ctx.beginPath();
  axes.forEach(([, val], i) => {
    const a = angle(i); const k = val / 100;
    const px = cx + Math.cos(a) * r * k; const py = cy + Math.sin(a) * r * k;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  });
  ctx.closePath(); ctx.fill(); ctx.stroke();
}
