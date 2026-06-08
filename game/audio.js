// Figaro aria – Il Barbiere di Siviglia (Rossini) – gesynthetiseerd via Web Audio API
const Audio = (() => {
  let ctx = null;
  let bgGain = null;
  let playing = false;
  let scheduleHandle = null;
  let startTime = 0;

  // Noten in Hz
  const NOTE = {
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00,
    A4: 440.00, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99,
    A5: 880.00, B5: 987.77,
    C3: 130.81, G3: 196.00, A3: 220.00, B3: 246.94,
    Bb4: 466.16, Ab4: 415.30, Gb4: 369.99, Eb4: 311.13,
    F3: 174.61, E3: 164.81, D3: 146.83,
    REST: 0,
  };

  const BPM = 148;
  const BEAT = 60 / BPM;
  const Q = BEAT;       // kwart noot
  const H = BEAT * 2;  // halve noot
  const E = BEAT / 2;  // achtste noot

  // "Largo al factotum" – Figaro intro melodie (vereenvoudigd)
  const MELODY = [
    // "La-ra-la-ra-la-ra-la-la..."
    [NOTE.C4, E], [NOTE.E4, E], [NOTE.G4, E], [NOTE.C5, E],
    [NOTE.C5, E], [NOTE.B4, E], [NOTE.A4, E], [NOTE.G4, E],
    [NOTE.G4, Q], [NOTE.REST, E],

    // "Fi-ga-ro! Fi-ga-ro!"
    [NOTE.G4, E], [NOTE.G4, E], [NOTE.G4, E],
    [NOTE.G4, Q + E], [NOTE.G4, E],
    [NOTE.G4, E], [NOTE.G4, E], [NOTE.G4, E],
    [NOTE.G4, H],

    // "Fi-ga-ro, Fi-ga-ro, Fi-ga-ro!"
    [NOTE.C4, E], [NOTE.E4, E], [NOTE.G4, E],
    [NOTE.G4, E], [NOTE.F4, E], [NOTE.E4, E],
    [NOTE.E4, E], [NOTE.D4, E], [NOTE.C4, E],
    [NOTE.C4, H],

    // herhaal hoogtepunt
    [NOTE.G4, E], [NOTE.A4, E], [NOTE.G4, E], [NOTE.F4, E],
    [NOTE.E4, E], [NOTE.F4, E], [NOTE.E4, E], [NOTE.D4, E],
    [NOTE.C4, Q], [NOTE.E4, Q],
    [NOTE.G4, Q], [NOTE.C5, H],

    // "Fi-ga-ro su! Fi-ga-ro giù!"
    [NOTE.C5, E], [NOTE.C5, E], [NOTE.C5, E],
    [NOTE.B4, E], [NOTE.A4, E], [NOTE.G4, E],
    [NOTE.G4, Q + E], [NOTE.G4, E],
    [NOTE.G4, E], [NOTE.G4, E], [NOTE.G4, E],

    // "Fi-ga-ro qua! Fi-ga-ro là!"
    [NOTE.A4, E], [NOTE.A4, E], [NOTE.A4, E],
    [NOTE.G4, E], [NOTE.F4, E], [NOTE.E4, E],
    [NOTE.D4, Q], [NOTE.E4, Q],
    [NOTE.C4, H], [NOTE.REST, Q],

    // bass lijn begeleidend motief
    [NOTE.C4, E], [NOTE.G3, E], [NOTE.C4, E], [NOTE.E4, E],
    [NOTE.G4, E], [NOTE.E4, E], [NOTE.C4, E], [NOTE.G3, E],
    [NOTE.F3, E], [NOTE.A3, E], [NOTE.F4, E], [NOTE.A4, E],
    [NOTE.G3, Q], [NOTE.G4, H],

    // hoog slot
    [NOTE.C5, E], [NOTE.B4, E], [NOTE.A4, E], [NOTE.G4, E],
    [NOTE.F4, E], [NOTE.E4, E], [NOTE.D4, E], [NOTE.C4, E],
    [NOTE.C5, Q], [NOTE.G4, Q], [NOTE.E4, Q], [NOTE.C4, H + Q],
    [NOTE.REST, Q],
  ];

  // bas begeleiding (kwintakkoorden)
  const BASS = [
    [NOTE.C3, H], [NOTE.G3, H],
    [NOTE.C3, H], [NOTE.G3, H],
    [NOTE.C3, H], [NOTE.G3, H],
    [NOTE.F3, H], [NOTE.C3, H],
    [NOTE.G3, H], [NOTE.D3, H],
    [NOTE.C3, Q], [NOTE.E3, Q], [NOTE.G3, H],
    [NOTE.C3, H], [NOTE.G3, H],
    [NOTE.C3, Q], [NOTE.G3, Q], [NOTE.C3, H],
  ];

  function playNote(freq, start, duration, vol, type) {
    if (!ctx || freq === 0) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(bgGain);
    osc.type = type || 'square';
    osc.frequency.setValueAtTime(freq, start);

    const attack = 0.02;
    const release = Math.min(0.08, duration * 0.3);
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(vol, start + attack);
    gain.gain.setValueAtTime(vol, start + duration - release);
    gain.gain.linearRampToValueAtTime(0, start + duration);

    osc.start(start);
    osc.stop(start + duration + 0.01);
  }

  function scheduleMelody(loopStart) {
    let t = loopStart;
    for (const [freq, dur] of MELODY) {
      playNote(freq, t, dur * 0.92, 0.18, 'square');
      t += dur;
    }

    // bas
    let bt = loopStart;
    for (const [freq, dur] of BASS) {
      playNote(freq, bt, dur * 0.85, 0.10, 'triangle');
      bt += dur;
    }

    const totalDur = MELODY.reduce((s, [, d]) => s + d, 0);
    return loopStart + totalDur;
  }

  function loop(nextStart) {
    const next = scheduleMelody(nextStart);
    scheduleHandle = setTimeout(() => loop(next), (next - ctx.currentTime - 0.5) * 1000);
  }

  return {
    init() {
      if (ctx) return;
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      bgGain = ctx.createGain();
      bgGain.gain.value = 0.5;
      bgGain.connect(ctx.destination);
    },

    start() {
      this.init();
      if (playing) return;
      playing = true;
      if (ctx.state === 'suspended') ctx.resume();
      startTime = ctx.currentTime + 0.1;
      loop(startTime);
    },

    stop() {
      if (!playing) return;
      playing = false;
      clearTimeout(scheduleHandle);
      bgGain.gain.setTargetAtTime(0, ctx.currentTime, 0.3);
      setTimeout(() => {
        bgGain.gain.value = 0.5;
      }, 1000);
    },

    toggle() {
      playing ? this.stop() : this.start();
    },

    isPlaying() { return playing; },
  };
})();
