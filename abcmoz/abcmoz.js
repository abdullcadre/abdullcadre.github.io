// ABCMOZ: jogo de demonstração. Trabalha só no navegador.
const game = document.querySelector(".game");
if (game) {
  const names = JSON.parse(game.dataset.names), ids = Object.keys(names), folder = game.dataset.img;
  const ask = game.querySelector(".ask span"), score = game.querySelector(".score b"), cards = game.querySelector(".cards");
  let wanted = "", points = 0, busy = false;
  const mix = list => list.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  function next() {
    const four = mix(ids.filter(x => x !== wanted)).slice(0, 4);
    wanted = four[0];
    ask.textContent = game.dataset.ask.replace("{1}", names[wanted]);
    cards.replaceChildren(...mix(four).map(id => {
      const b = document.createElement("button"), i = new Image();
      b.type = "button"; b.setAttribute("aria-label", names[id]);
      i.src = folder + "pic-" + id + ".webp"; i.alt = ""; b.append(i);
      b.onclick = () => {
        if (busy) return;
        if (id !== wanted) { b.className = "no"; return; }
        b.className = "yes"; busy = true; score.textContent = ++points;
        setTimeout(() => { busy = false; next(); }, 800);
      };
      return b;
    }));
  }
  next();
}
