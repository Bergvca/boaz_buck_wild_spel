const Touch = {
  // Koppeling knop-id → Input key code
  _map: {
    'btn-left':    'ArrowLeft',
    'btn-right':   'ArrowRight',
    'btn-up':      'ArrowUp',
    'btn-attack':  'KeyZ',
    'btn-heavy':   'KeyX',
    'btn-special': 'KeyA',
    'btn-block':   'KeyS',
  },

  init() {
    for (const [id, key] of Object.entries(this._map)) {
      const el = document.getElementById(id);
      if (!el) continue;
      this._wire(el, key);
    }

    // Start-knop
    const startEl = document.getElementById('btn-start');
    if (startEl) {
      startEl.addEventListener('touchstart', e => {
        e.preventDefault();
        Input.justPressed['Enter'] = true;
        Input.keys['Enter'] = true;
        startEl.classList.add('pressed');
      }, { passive: false });
      startEl.addEventListener('touchend', e => {
        e.preventDefault();
        Input.keys['Enter'] = false;
        startEl.classList.remove('pressed');
      }, { passive: false });
    }

    // Muziekknop
    const musicEl = document.getElementById('btn-music');
    if (musicEl) {
      musicEl.addEventListener('touchstart', e => {
        e.preventDefault();
        Audio.toggle();
        musicEl.classList.add('pressed');
      }, { passive: false });
      musicEl.addEventListener('touchend', e => {
        e.preventDefault();
        musicEl.classList.remove('pressed');
      }, { passive: false });
    }
  },

  _wire(el, key) {
    const press = e => {
      e.preventDefault();
      if (!Input.keys[key]) Input.justPressed[key] = true;
      Input.keys[key] = true;
      el.classList.add('pressed');
    };
    const release = e => {
      e.preventDefault();
      Input.keys[key] = false;
      el.classList.remove('pressed');
    };
    el.addEventListener('touchstart',  press,   { passive: false });
    el.addEventListener('touchend',    release, { passive: false });
    el.addEventListener('touchcancel', release, { passive: false });
  },
};
