// Demonstração: um comando que controla uma TV desenhada na página. Nada sai do navegador.
(function () {
  const demo = document.querySelector('.demo');
  if (!demo) return;
  const $ = (s) => demo.querySelector(s);
  const tiles = [...demo.querySelectorAll('.tiles span')];
  const open = $('.open'), off = $('.off'), sign = $('.sign'), vol = $('.vol');
  const state = { on: true, tile: 0, open: false, playing: true, volume: 12, muted: false, sign: false };
  const words = demo.dataset;
  let volTimer;

  function draw() {
    tiles.forEach((t, i) => t.classList.toggle('sel', i === state.tile));
    open.hidden = !state.open;
    if (state.open) {
      const tile = tiles[state.tile];
      open.style.setProperty('--c', tile.style.getPropertyValue('--c'));
      open.querySelector('b').textContent = tile.textContent;
      open.querySelector('small').textContent = state.playing ? words.playing : words.paused;
    }
    sign.hidden = !state.sign;
    off.hidden = state.on;
    $('[data-k=power]').classList.toggle('on', state.on);
    $('[data-k=mute]').classList.toggle('on', state.muted);
    $('[data-k=mute]').setAttribute('aria-pressed', state.muted);
    $('.level').textContent = state.muted ? 0 : state.volume;
  }

  function showVolume() {
    vol.textContent = state.muted ? words.muted : 'VOL ' + state.volume;
    vol.hidden = !state.on;
    clearTimeout(volTimer);
    volTimer = setTimeout(() => { vol.hidden = true; }, 1300);
  }

  const keys = {
    power() { state.on = !state.on; state.sign = false; },
    mute() { state.muted = !state.muted; showVolume(); },
    volup() { state.muted = false; state.volume = Math.min(30, state.volume + 1); showVolume(); },
    voldown() { state.muted = false; state.volume = Math.max(0, state.volume - 1); showVolume(); },
    left() { if (!state.open) state.tile = Math.max(0, state.tile - 1); },
    right() { if (!state.open) state.tile = Math.min(tiles.length - 1, state.tile + 1); },
    ok() { state.open = true; state.playing = true; },
    back() { if (state.sign) state.sign = false; else state.open = false; },
    home() { state.open = false; state.sign = false; },
    play() { state.playing = !state.playing; },
    chup() { state.tile = (state.tile + 1) % tiles.length; state.open = true; },
    chdown() { state.tile = (state.tile + tiles.length - 1) % tiles.length; state.open = true; },
    rew() {}, ff() {}, up() {}, down() {}
  };

  function press(key) {
    if (!state.on && key !== 'power') return;
    if (state.sign && !['power', 'back', 'home', 'mute', 'volup', 'voldown'].includes(key)) return;
    keys[key]();
    draw();
  }

  $('.rc').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) press(b.dataset.k);
  });

  $('form').addEventListener('submit', (e) => {
    e.preventDefault();
    const text = $('form input').value.trim();
    if (!text) return;
    const span = sign.querySelector('span');
    span.textContent = text;
    // Textos longos demoram mais, para a velocidade parecer a mesma
    span.style.animationDuration = Math.max(6, 5 + text.length * 0.35) + 's';
    state.on = true;
    state.sign = true;
    draw();
  });

  draw();
})();
