/* Demonstração do ponto de venda. Nada é enviado nem guardado. */
(() => {
    const till = document.querySelector('.till');
    if (!till) return;
    const t = till.dataset;
    const $ = (s) => till.querySelector(s);
    const list = $('.bill ul'), cash = $('.bill input'), pay = $('.pay');
    const goods = Array.from(till.querySelectorAll('.goods button'));
    const order = new Map([[1, 2], [0, 1]]);   // product index → quantity
    const price = (i) => Number(goods[i].dataset.price);
    const name = (i) => goods[i].querySelector('span').textContent;
    const money = (v) => `${v.toFixed(2).replace('.', t.decimal)} MT`;
    const total = () => [...order].reduce((s, [i, q]) => s + price(i) * q, 0);

    function draw() {
        goods.forEach((g, i) => {
            g.querySelector('i')?.remove();
            if (order.has(i)) g.insertAdjacentHTML('afterbegin', `<i>${order.get(i)}</i>`);
        });
        list.innerHTML = order.size ? [...order].map(([i, q]) =>
            `<li><span>${name(i)}</span><span class="qty"><button type="button" data-i="${i}" data-d="-1" aria-label="${t.less}: ${name(i)}">−</button><span>${q}</span><button type="button" data-i="${i}" data-d="1" aria-label="${t.more}: ${name(i)}">+</button></span><b>${money(price(i) * q)}</b></li>`
        ).join('') : `<li class="none">${t.empty}</li>`;
        const sum = total(), change = Number(cash.value) - sum;
        $('.total').textContent = money(sum);
        $('.change').textContent = change >= 0 ? money(change) : t.short;
        pay.disabled = !sum || change < 0;
    }
    function add(i, d) {
        const q = (order.get(i) || 0) + d;
        if (q > 0) order.set(i, Math.min(q, 99)); else order.delete(i);
        draw();
    }
    function receipt() {
        const W = 30, row = (a, b) => a.slice(0, W - b.length - 1).padEnd(W - b.length) + b;
        const line = '-'.repeat(W), sum = total();
        $('.slip pre').textContent = [t.shop, t.receipt, line,
            ...[...order].flatMap(([i, q]) => [name(i).slice(0, W), row(`  ${q} x ${price(i)}`, money(price(i) * q))]),
            line, row(t.total, money(sum)), row(t.cash, money(Number(cash.value))), row(t.change, money(Number(cash.value) - sum)), line, t.thanks].join('\n');
    }
    function show(done) {
        $('.order').hidden = done;
        $('.slip').hidden = !done;
        goods.forEach(g => { g.disabled = done; });
    }

    goods.forEach((g, i) => g.addEventListener('click', () => add(i, 1)));
    list.addEventListener('click', (e) => {
        const b = e.target.closest('button');
        if (b) add(Number(b.dataset.i), Number(b.dataset.d));
    });
    cash.addEventListener('input', draw);
    pay.addEventListener('click', () => { receipt(); show(true); $('.again').focus({ preventScroll: true }); });
    $('.again').addEventListener('click', () => { order.clear(); cash.value = 500; show(false); draw(); });
    draw();
})();
