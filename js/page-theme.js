/* Light and dark theme of the app pages. The choice is the same one of the portfolio (localStorage "theme").
   Without a choice, the page follows the device. It is loaded in <head>, so the page never opens in the wrong colours. */
(() => {
    const root = document.documentElement;
    const device = window.matchMedia('(prefers-color-scheme: dark)');
    const saved = () => { try { return localStorage.getItem('theme'); } catch { return null; } };
    const apply = () => { root.dataset.theme = saved() || (device.matches ? 'dark' : 'light'); };

    apply();
    device.addEventListener('change', apply);
    window.addEventListener('storage', apply);
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.theme')) return;
        const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
        root.dataset.theme = next;
        try { localStorage.setItem('theme', next); } catch { /* private window: the theme lasts until the page closes */ }
    });
})();
