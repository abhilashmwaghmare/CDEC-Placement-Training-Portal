(() => {
  const inject = () => {
    // 1. Sidebar nav button under Placement Resources
    const side = document.getElementById('side');
    if (side && !side.querySelector('.ats-kit-nav-btn')) {
      const videoBtn = side.querySelector('.video-sop-nav-btn');
      const labels = [...side.querySelectorAll('.nav-label')];
      const resources = labels.find(x => x.textContent.includes('Placement Resources'));
      const btn = document.createElement('button');
      btn.className = 'nav-btn ats-kit-nav-btn';
      btn.innerHTML = '📄 ATS Resume Kit <span>10 DOCX</span>';
      btn.onclick = () => window.showAtsResumeKit?.('templates');
      if (videoBtn) videoBtn.after(btn);
      else if (resources) resources.after(btn);
      else side.appendChild(btn);
    }

    // 2. Topbar quick button (on non-ATS-Kit views)
    const topActions = document.querySelector('.topbar .top-actions');
    if (topActions && !document.querySelector('.ar-hero') && !topActions.querySelector('.ats-kit-top-btn')) {
      const tbtn = document.createElement('button');
      tbtn.className = 'pill-btn ats-kit-top-btn';
      tbtn.textContent = '📄 ATS Resume Kit';
      tbtn.onclick = () => window.showAtsResumeKit?.('templates');
      topActions.appendChild(tbtn);
    }

    // 3. Dashboard Quick Access card
    const quickGrid = document.querySelector('.quick-grid');
    if (quickGrid && !quickGrid.querySelector('.ats-kit-quick-card')) {
      const card = document.createElement('div');
      card.className = 'card click ats-kit-quick-card';
      card.innerHTML = '<div class="quick-icon">📄</div><h4>2026 ATS Resume Kit</h4><p>26-page playbook, 20 samples (6–9 mo internship, lateral &amp; gap) + 10 editable .docx templates.</p>';
      card.onclick = () => window.showAtsResumeKit?.('templates');
      quickGrid.appendChild(card);
    }

    // 4. Resume Studio top featured banner
    const resumePro = document.querySelector('.resume-library-pro');
    if (resumePro && !resumePro.querySelector('.ar-studio-banner')) {
      const banner = document.createElement('div');
      banner.className = 'ar-studio-banner';
      banner.innerHTML = `
        <div>
          <span class="ar-eyebrow">NEW 2026 ATS SHORTLIST STANDARD · ZERO CANVA REJECTION</span>
          <h4>2026 ATS Resume Playbook (26 Pages, 20 Samples) + 10 Editable Word (.docx) Templates</h4>
          <p>Use single-column ATS-safe .docx templates for Naukri, Workday &amp; Greenhouse instead of 2-column Canva layouts. Includes 6–9 month internship framing, Python FastAPI, GenAI/RAG, DevOps/SRE &amp; Non-IT Career-Gap samples.</p>
        </div>
        <div class="ar-hero-actions">
          <button class="ar-btn primary">📝 Open 10 Editable .docx &amp; Playbook →</button>
        </div>`;
      banner.querySelector('button').onclick = () => window.showAtsResumeKit?.('templates');
      resumePro.prepend(banner);
    }

    // 5. SOP & Document Library featured card
    const isSopLib = [...document.querySelectorAll('.section-title h3')].some(h => h.textContent.includes('SOP & Document Library'));
    const sopGrid = isSopLib ? document.querySelector('.content > .grid:not(.quick-grid)') : null;
    if (sopGrid && !sopGrid.querySelector('.ats-kit-lib-card')) {
      const card = document.createElement('div');
      card.className = 'card click ats-kit-lib-card';
      card.innerHTML = '<div class="day-num">10</div><h4>2026 ATS Resume Playbook &amp; 10 Editable .DOCX Kit</h4><p>26 pages · 20 Domain Samples + 10 Word Templates + AI JD Prompts</p><button class="pill-btn primary">Open ATS Kit &amp; .DOCX</button>';
      card.querySelector('button').onclick = (e) => { e.stopPropagation(); window.showAtsResumeKit?.('templates'); };
      card.onclick = () => window.showAtsResumeKit?.('templates');
      sopGrid.prepend(card);
    }
  };

  new MutationObserver(inject).observe(document.body, { childList: true, subtree: true });
  inject();

  if (location.hash === '#ats-resume-kit') {
    setTimeout(() => window.showAtsResumeKit?.('templates'), 30);
  }
})();
