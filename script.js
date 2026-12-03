/* Shared interactive features for every page. */
// 7. INTERACTIVE HOMOLOGY SYMBOL: each click shows the next expression.
    const homologySymbols = [
      String.raw`\operatorname{Kh}(K)`,
      String.raw`\operatorname{Kh}_{\mathrm{odd}}(K)`,
      String.raw`\operatorname{HHH}(K)`,
      String.raw`\widehat{\operatorname{HF}}(K)`,
      String.raw`\mathcal{H}_{\mathfrak{sl}_n}(K)`,
      String.raw`\mathcal{H}_{\mathfrak{gl}_n}(K)`
    
    ];
    let homologyIndex = 0;
    document.getElementById('homology-button').addEventListener('click', async () => {
      homologyIndex = (homologyIndex + 1) % homologySymbols.length;
      const symbol = document.getElementById('homology-symbol');
      // Clear MathJax's previous typesetting before updating the expression.
      if (window.MathJax?.typesetClear) MathJax.typesetClear([symbol]);
      symbol.textContent = `\\(${homologySymbols[homologyIndex]}\\)`;
      if (window.MathJax?.typesetPromise) await MathJax.typesetPromise([symbol]);
    });

    // 8. DARK MODE: remembers the selected theme when local storage is available.
    const themeToggle = document.getElementById('theme-toggle');
    try {
      if (localStorage.getItem('math-theme') === 'dark') document.documentElement.dataset.theme = 'dark';
    } catch (_) {}
    themeToggle.addEventListener('click', () => {
      const dark = document.documentElement.dataset.theme !== 'dark';
      document.documentElement.dataset.theme = dark ? 'dark' : 'light';
      try { localStorage.setItem('math-theme', dark ? 'dark' : 'light'); } catch (_) {}
    });

    // 9. PLAYFUL SIDEBAR THOUGHTS: add your own lines to this list.
    const thoughts = [
      'A knot is just a circle with a complicated résumé.',
      'Some problems are easier after a cup of coffee. Some require a second cup.',
      'Topology: where a change of perspective can change everything.',
      'A good invariant remembers what a diagram forgets.',
      'A little categorification goes a long way.'
    ];
    let thoughtIndex = 0;
    document.getElementById('next-thought')?.addEventListener('click', () => {
      thoughtIndex = (thoughtIndex + 1) % thoughts.length;
      document.getElementById('thought').textContent = thoughts[thoughtIndex];
    });
    document.getElementById('year').textContent = new Date().getFullYear();
