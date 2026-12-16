(() => {
  const inject = () => {
    // 1. Sidebar nav button under Placement Resources
    const side = document.getElementById('side');
    if (side && !side.querySelector('.video-sop-nav-btn')) {
      const labels = [...side.querySelectorAll('.nav-label')];
      const resources = labels.find(x => x.textContent.includes('Placement Resources'));
      const btn = document.createElement('button');
      btn.className = 'nav-btn video-sop-nav-btn';
      btn.innerHTML = '▶ 60-Sec Video SOP <span>8p · AI</span>';
      btn.onclick = () => window.showVideoIntroSop?.('toolkit');
      if (resources) resources.after(btn);
      else side.appendChild(btn);
    }

    // 2. Topbar quick button (on non-video-SOP views)
    const topActions = document.querySelector('.topbar .top-actions');
    if (topActions && !document.querySelector('.vs-hero') && !topActions.querySelector('.video-sop-top-btn')) {
      const tbtn = document.createElement('button');
      tbtn.className = 'pill-btn video-sop-top-btn';
      tbtn.textContent = '▶ 60s Video SOP';
      tbtn.onclick = () => window.showVideoIntroSop?.('toolkit');
      topActions.appendChild(tbtn);
    }

    // 3. Dashboard Quick Access card
    const quickGrid = document.querySelector('.quick-grid');
    if (quickGrid && !quickGrid.querySelector('.video-sop-quick-card')) {
      const card = document.createElement('div');
      card.className = 'card click video-sop-quick-card';
      card.innerHTML = '<div class="quick-icon">▶</div><h4>60-Sec Video Intro SOP</h4><p>8-page 2026 AI edition SOP, Anti-Slop prompt, 20 domain scripts &amp; 60s timer.</p>';
      card.onclick = () => window.showVideoIntroSop?.('toolkit');
      quickGrid.appendChild(card);
    }

    // 4. SOP & Document Library featured card
    const isSopLib = [...document.querySelectorAll('.section-title h3')].some(h => h.textContent.includes('SOP & Document Library'));
    const sopGrid = isSopLib ? document.querySelector('.content > .grid:not(.quick-grid)') : null;
    if (sopGrid && !sopGrid.querySelector('.video-sop-lib-card')) {
      const card = document.createElement('div');
      card.className = 'card click video-sop-lib-card';
      card.innerHTML = '<div class="day-num">09</div><h4>60-Sec Candidate Video Intro SOP (2026 AI Edition)</h4><p>8 pages · AI Prep Toolkit + 20 Domain Scripts + Interactive PDF</p><button class="pill-btn primary">Open 8-Page SOP &amp; PDF</button>';
      card.querySelector('button').onclick = (e) => { e.stopPropagation(); window.showVideoIntroSop?.('toolkit'); };
      card.onclick = () => window.showVideoIntroSop?.('toolkit');
      sopGrid.prepend(card);
    }
  };

  new MutationObserver(inject).observe(document.body, { childList: true, subtree: true });
  inject();

  if (location.hash === '#video-intro-sop') {
    setTimeout(() => window.showVideoIntroSop?.('toolkit'), 30);
  }
})();
