const UI = {
  drawHpBar(ctx, x, y, w, h, current, max, label, alignRight) {
    const pct = current / max;
    const barColor = pct > 0.5 ? COL.HP_GREEN : pct > 0.25 ? '#ccaa00' : COL.HP_RED;

    // achtergrond
    ctx.fillStyle = '#111';
    ctx.fillRect(x, y, w, h);

    // balk
    const filledW = Math.round(w * pct);
    const barX = alignRight ? x + w - filledW : x;
    ctx.fillStyle = barColor;
    ctx.fillRect(barX, y, filledW, h);

    // rand
    ctx.strokeStyle = '#555';
    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, w, h);

    // naam
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 12px monospace';
    ctx.textAlign = alignRight ? 'right' : 'left';
    ctx.fillText(label, alignRight ? x + w : x, y - 4);

    // HP getal
    ctx.fillStyle = '#ccc';
    ctx.font = '10px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`${current}/${max}`, x + w / 2, y + h - 2);
  },

  drawTimer(ctx, seconds) {
    const s = Math.ceil(seconds);
    const color = s <= 10 ? '#ff4444' : '#ffffff';
    ctx.fillStyle = color;
    ctx.font = 'bold 20px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(String(s).padStart(2, '0'), C.W / 2, 28);
  },

  drawMenu(ctx) {
    ctx.fillStyle = 'rgba(0,0,0,0.85)';
    ctx.fillRect(0, 0, C.W, C.H);

    // titel
    ctx.fillStyle = '#ffdd00';
    ctx.font = 'bold 48px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('BUCK WILD', C.W / 2, 120);

    ctx.fillStyle = '#cc4400';
    ctx.font = 'bold 28px monospace';
    ctx.fillText('vs RUDY', C.W / 2, 165);

    // ondertitel
    ctx.fillStyle = '#aaaaff';
    ctx.font = '14px monospace';
    ctx.fillText('Ice Age Vechtspel', C.W / 2, 200);

    // besturing
    ctx.fillStyle = '#888';
    ctx.font = '12px monospace';
    const controls = [
      '← → Lopen   ↑ Springen   ↓/S Blokkeren',
      'Z Lichte aanval   X Zware aanval',
      'A Speciale aanval  (BUCK WILD!)',
    ];
    controls.forEach((line, i) => {
      ctx.fillText(line, C.W / 2, 250 + i * 18);
    });

    // start knop
    const blink = Math.floor(Date.now() / 500) % 2 === 0;
    if (blink) {
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 18px monospace';
      ctx.fillText('Druk ENTER of SPATIE om te starten', C.W / 2, 340);
    }

    // muziek hint
    ctx.fillStyle = '#666';
    ctx.font = '11px monospace';
    ctx.fillText('M = muziek aan/uit  ♪ Figaro! Figaro!', C.W / 2, 370);
  },

  drawEndScreen(ctx, won) {
    ctx.fillStyle = 'rgba(0,0,0,0.75)';
    ctx.fillRect(0, 0, C.W, C.H);

    if (won) {
      ctx.fillStyle = '#ffdd00';
      ctx.font = 'bold 52px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('BUCK WINT!', C.W / 2, 160);
      ctx.fillStyle = '#88ff88';
      ctx.font = '20px monospace';
      ctx.fillText('Rudy is verslagen!', C.W / 2, 210);
    } else {
      ctx.fillStyle = '#ff4444';
      ctx.font = 'bold 52px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('RUDY WINT!', C.W / 2, 160);
      ctx.fillStyle = '#ffaaaa';
      ctx.font = '20px monospace';
      ctx.fillText('Buck is gevallen...', C.W / 2, 210);
    }

    const blink = Math.floor(Date.now() / 500) % 2 === 0;
    if (blink) {
      ctx.fillStyle = '#ffffff';
      ctx.font = '16px monospace';
      ctx.fillText('Druk ENTER of SPATIE om opnieuw te spelen', C.W / 2, 280);
    }
  },

  drawSpecialCooldown(ctx, cooldown, maxCooldown) {
    const x = 20, y = 60, w = 150, h = 8;
    ctx.fillStyle = '#111';
    ctx.fillRect(x, y, w, h);
    const pct = 1 - cooldown / maxCooldown;
    ctx.fillStyle = cooldown > 0 ? '#555' : '#ffdd00';
    ctx.fillRect(x, y, Math.round(w * pct), h);
    ctx.strokeStyle = '#444';
    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, w, h);
    ctx.fillStyle = cooldown > 0 ? '#888' : '#ffdd00';
    ctx.font = '10px monospace';
    ctx.textAlign = 'left';
    ctx.fillText(cooldown > 0 ? `A: ${(cooldown/1000).toFixed(1)}s` : 'A: KLAAR!', x, y - 2);
  },

  draw(ctx, buck, rudy, timeLeft) {
    const BAR_W = 220, BAR_H = 14;
    this.drawHpBar(ctx, 20, 16, BAR_W, BAR_H, buck.hp, buck.maxHp, 'BUCK WILD', false);
    this.drawHpBar(ctx, C.W - 20 - BAR_W, 16, BAR_W, BAR_H, rudy.hp, rudy.maxHp, 'RUDY', true);
    this.drawTimer(ctx, timeLeft);
    this.drawSpecialCooldown(ctx, buck.specialCooldown, C.BUCK.SPECIAL_COOLDOWN);

    // muziek indicator
    const musicLabel = Audio.isPlaying() ? '♪ M' : '♪ off';
    ctx.fillStyle = Audio.isPlaying() ? '#88ff88' : '#666';
    ctx.font = '11px monospace';
    ctx.textAlign = 'right';
    ctx.fillText(musicLabel, C.W - 8, C.H - 6);
  },
};
