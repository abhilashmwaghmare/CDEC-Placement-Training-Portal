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
      card.innerHTML = '<div class="quick-icon">▶</div><h4>60-Sec Video Intro SOP &amp; Demo</h4><p>8p AI SOP, playable 57s HD demo, 3p Google Drive Sharing SOP, 20 scripts &amp; 60s timer.</p>';
      card.onclick = () => window.showVideoIntroSop?.('toolkit');
      quickGrid.appendChild(card);
    }

    // 4. SOP & Document Library featured cards (Video Intro SOP + Google Drive Sharing SOP)
    const isSopLib = [...document.querySelectorAll('.section-title h3')].some(h => h.textContent.includes('SOP & Document Library'));
    const sopGrid = isSopLib ? document.querySelector('.content > .grid:not(.quick-grid)') : null;
    if (sopGrid && !sopGrid.querySelector('.video-sop-lib-card')) {
      const card = document.createElement('div');
      card.className = 'card click video-sop-lib-card';
      card.innerHTML = '<div class="day-num">09</div><h4>60-Sec Candidate Video Intro SOP &amp; 57s Demo</h4><p>8p AI SOP + Playable 57s HD Demo + 20 Domain Scripts + Timer</p><button class="pill-btn primary">Open Video SOP &amp; Demo</button>';
      card.querySelector('button').onclick = (e) => { e.stopPropagation(); window.showVideoIntroSop?.('toolkit'); };
      card.onclick = () => window.showVideoIntroSop?.('toolkit');
      sopGrid.prepend(card);
    }
    if (sopGrid && !sopGrid.querySelector('.gdrive-sop-lib-card')) {
      const durl = './60-Sec-Video-Intro-SOP/CloudBlitz%20-%20Google%20Drive%20Video%20Upload%20%26%20Link%20Sharing%20SOP.pdf';
      const gcard = document.createElement('div');
      gcard.className = 'card click gdrive-sop-lib-card';
      gcard.innerHTML = `<div class="day-num">11</div><h4>Google Drive Video Upload &amp; Sharing SOP</h4><p>3 pages · 4 Real Screenshots · Anyone with the link (Viewer) + Incognito Test</p><a class="pill-btn primary" href="${durl}" target="_blank" rel="noopener">Open 3-Page Drive SOP ↗</a>`;
      gcard.querySelector('a').onclick = (e) => e.stopPropagation();
      gcard.onclick = () => window.open(durl, '_blank', 'noopener');
      sopGrid.prepend(gcard);
    }
  };

  new MutationObserver(inject).observe(document.body, { childList: true, subtree: true });
  inject();

  if (location.hash === '#video-intro-sop') {
    setTimeout(() => window.showVideoIntroSop?.('toolkit'), 30);
  }
})();
