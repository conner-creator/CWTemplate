/* App shell, hash router and all prototype interactions. */
(function () {
  const { ui: U, data: D, pages: P } = window.CW;
  const { esc } = U;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ------------------------------------------------------------------ shell */
  function sidebar() {
    return `<aside id="sidebar" class="w-64 shrink-0 h-screen bg-sidebar-primary relative flex flex-col z-40">
      <div class="flex-1 overflow-y-auto overflow-x-hidden scrollbar-v2 pb-2">
        <a href="#/dashboard" class="flex items-center justify-center h-14 pt-2">
          <span class="logo-full font-sans font-extrabold text-white text-[23px] tracking-tight leading-none">CountingWorks<sup class="text-[9px] font-semibold align-super">®</sup><span class="text-brand-cyan font-bold ml-0.5">PRO</span></span>
          <span class="logo-mini hidden h-9 w-9 rounded-lg bg-brand-cyan text-white font-extrabold items-center justify-center">CW</span>
        </a>
        <nav class="flex flex-col gap-5 mt-6 text-white text-sm font-inter">
          ${D.nav.map((g) => `<div>
            ${g.section ? `<div class="nav-section uppercase font-semibold text-xs tracking-widest mt-3 mb-2 ml-4 whitespace-nowrap">${g.section}</div>` : ''}
            ${g.items.map((it) => `<a href="#/${it.id}" data-nav-id="${it.id}" title="${it.label}" class="nav-link px-5 py-2 flex items-center gap-3 hover:bg-sidebar-secondary transition-colors duration-100 whitespace-nowrap">
              <span class="w-5 h-5 shrink-0 flex items-center justify-center">${icon(it.icon, 'w-5 h-5')}</span><span class="nav-label">${it.label}</span></a>`).join('')}
          </div>`).join('')}
        </nav>
      </div>
      <a href="javascript:void 0" data-toast="Terms of Use" class="nav-label block px-6 py-3 text-sm text-white font-inter">Terms of Use</a>
      <button id="collapse-btn" data-collapse class="absolute -right-3 top-12 h-6 w-6 rounded-full bg-sidebar-secondary text-white flex items-center justify-center ring-2 ring-white/10">${icon('chevronLeft', 'w-3.5 h-3.5 transition-transform')}</button>
    </aside>`;
  }

  function topbar() {
    const u = D.user;
    const pill = (ic, label, attrs) => `<button ${attrs} class="inline-flex items-center gap-1.5 h-7 px-3 rounded-md border border-gray-200 bg-white text-xs font-semibold text-blue-700 hover:bg-blue-50 font-inter">${icon(ic, 'w-4 h-4')}${label}</button>`;
    return `<header class="relative z-30 shrink-0 h-16 bg-white border-b border-gray-200 shadow-xs flex items-center px-6 gap-4">
      <button data-palette class="flex items-center gap-3 text-gray-700 font-inter">${icon('search', 'w-5 h-5 text-gray-500')}<span class="text-[15px]">Search everything <span class="text-xs text-gray-500">(cmd + s)</span></span></button>
      <span class="flex-1"></span>
      ${pill('monitor', 'Host a Meeting', 'data-toast="Meeting room opened (prototype)"')}
      ${pill('gift', 'Refer &amp; Earn', 'data-toast="Referral link copied (prototype)"')}
      <a href="#/max" class="inline-flex items-center gap-2 h-7 px-3 rounded-md border border-gray-200 text-xs text-gray-700 font-inter">${icon('database', 'w-4 h-4 text-gray-500')}${D.firm.credits} credits</a>
      <div class="relative">
        <button data-menu="notif-panel" class="relative p-1 text-gray-800">${icon('bell', 'w-6 h-6')}<span id="notif-badge" class="absolute -top-1.5 -right-1.5 h-[18px] min-w-[18px] px-1 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">${D.firm.notifications}</span></button>
        <div id="notif-panel" data-menu-panel class="hidden absolute right-0 mt-3 w-96 bg-white border border-gray-200 rounded-md shadow-xl overflow-hidden">
          <div class="flex justify-between items-center px-4 py-4 border-b border-gray-100"><span class="text-gray-800">Notifications</span><button data-mark-read class="text-emerald-700 font-semibold">Mark All As Read</button></div>
          <div class="max-h-80 overflow-y-auto scrollbar-v2">${D.notifications.map(([i, t, d]) => `<div data-notif class="flex gap-4 px-4 py-3 bg-blue-50 border-b border-white"><span class="w-12 text-center text-xl text-indigo-400 pt-1">${i}</span><div class="flex-1"><p class="text-gray-800">${t}</p><p class="text-xs text-gray-600 mt-1">${d}</p></div></div>`).join('')}</div>
        </div>
      </div>
      <div class="relative">
        <button data-menu="user-panel" class="flex items-center gap-3 text-left">${U.avatar(u.first + ' ' + u.last, 'navy', 'h-9 w-9 text-sm')}<span class="font-inter leading-tight"><span class="block text-sm font-semibold text-gray-800">${u.first} ${u.last}</span><span class="block text-xs text-gray-600">${u.email}</span></span></button>
        <div id="user-panel" data-menu-panel class="hidden absolute right-0 mt-3 w-56 bg-white border border-gray-200 rounded-md shadow-xl py-1 text-sm font-inter">
          <a href="#/profile" class="block px-4 py-2 hover:bg-gray-50">Profile</a><a href="#/max" class="block px-4 py-2 hover:bg-gray-50">MAX credits</a>
          <button data-toast="Billing (prototype)" class="block w-full text-left px-4 py-2 hover:bg-gray-50">Billing</button><div class="border-t border-gray-100 my-1"></div>
          <button data-toast="Logged out (prototype)" class="block w-full text-left px-4 py-2 hover:bg-gray-50">Log out</button>
        </div>
      </div>
    </header>`;
  }

  $('#app').innerHTML = `${sidebar()}<div class="flex-1 min-w-0 flex flex-col">${topbar()}<main id="main" class="relative flex-1 overflow-y-auto scrollbar-v2"></main></div>
    <button data-toast="Support chat (prototype)" class="fixed bottom-6 right-6 z-30 h-14 w-14 rounded-full bg-sky-500 text-white shadow-lg flex items-center justify-center">${icon('chatBubble', 'w-7 h-7')}</button>`;

  /* ------------------------------------------------------------------ router */
  const closeMenus = () => $$('[data-menu-panel]').forEach((p) => p.classList.add('hidden'));
  function route() {
    closeMenus();
    const parts = (location.hash.replace(/^#\/?/, '') || 'dashboard').split('/');
    const [id, sub] = parts;
    const page = P[id] || P.dashboard;
    const main = $('#main');
    main.innerHTML = `<div class="page-enter ${page.flush ? 'h-full' : 'min-h-full px-6 py-5'}">${page.render(sub)}</div>`;
    main.scrollTop = 0;
    $$('[data-nav-id]').forEach((a) => {
      const on = a.dataset.navId === (P[id] ? id : 'dashboard');
      a.classList.toggle('bg-sidebar-secondary', on);
    });
    document.title = `${page.title} · CountingWorks PRO (prototype)`;
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
    $$('[data-today]').forEach((el) => (el.textContent = today));
  }
  window.addEventListener('hashchange', route);

  /* ------------------------------------------------------------------ helpers */
  function toast(msg) {
    const el = document.createElement('div');
    el.className = 'toast-enter max-w-sm rounded-lg bg-gray-900 text-white text-sm px-4 py-3 shadow-lg font-inter flex items-center gap-2';
    el.innerHTML = `${icon('checkCircle', 'w-4 h-4 text-emerald-400 shrink-0')}<span>${esc(msg)}</span>`;
    $('#toast-root').appendChild(el);
    setTimeout(() => { el.style.transition = 'opacity .3s'; el.style.opacity = '0'; setTimeout(() => el.remove(), 300); }, 2600);
  }
  window.CW.toast = toast;

  function openModal(cfg) {
    closeMenus();
    const field = (f, i) => {
      const id = 'f' + i, base = 'mt-1 w-full rounded-md border border-gray-300 px-3 text-sm focus:outline-none focus:border-primary-light focus:ring-2 focus:ring-primary-lighter';
      const input = f.type === 'select' ? `<select id="${id}" class="${base} h-10">${f.options.map((o) => `<option>${esc(o)}</option>`).join('')}</select>`
        : f.type === 'textarea' ? `<textarea id="${id}" rows="4" class="${base} py-2"></textarea>`
          : `<input id="${id}" type="${f.type || 'text'}" class="${base} h-10"/>`;
      return `<label class="block mb-4"><span class="text-sm font-medium text-gray-700">${esc(f.label)}</span>${input}</label>`;
    };
    $('#modal-root').innerHTML = `<div data-modal-backdrop class="fixed inset-0 z-[90] bg-gray-900/40 flex items-start justify-center pt-24">
      <form data-modal-form class="w-full max-w-lg bg-white rounded-xl shadow-2xl font-inter">
        <div class="flex justify-between items-center px-6 py-4 border-b border-gray-100"><h3 class="text-lg font-semibold text-gray-900">${esc(cfg.title)}</h3><button type="button" data-modal-close class="text-gray-400">${icon('x', 'w-5 h-5')}</button></div>
        <div class="px-6 pt-5">${(cfg.fields || []).map(field).join('')}</div>
        <div class="flex justify-end gap-3 px-6 py-4 bg-gray-50 rounded-b-xl"><button type="button" data-modal-close class="h-9 px-4 rounded-md border border-gray-300 bg-white text-sm">Cancel</button><button class="h-9 px-4 rounded-md bg-primary-darker text-white text-sm font-medium">${esc(cfg.submit || 'Create')}</button></div>
      </form></div>`;
    const first = $('#modal-root input, #modal-root textarea, #modal-root select'); first && first.focus();
    $('[data-modal-form]').addEventListener('submit', (e) => { e.preventDefault(); closeModal(); toast(`${cfg.title}: saved (prototype only)`); });
  }
  const closeModal = () => ($('#modal-root').innerHTML = '');

  function openPalette() {
    closeMenus();
    const items = [
      ...D.nav.flatMap((g) => g.items.map((i) => ({ label: i.label, sub: g.section || 'Navigation', href: '#/' + i.id, icon: i.icon }))),
      ...D.clients.map((c) => ({ label: c.name, sub: 'Client', href: '#/clienthub/clients', icon: 'user' })),
    ];
    $('#modal-root').innerHTML = `<div data-modal-backdrop class="fixed inset-0 z-[90] bg-gray-900/40 flex items-start justify-center pt-24">
      <div class="w-full max-w-xl bg-white rounded-xl shadow-2xl overflow-hidden font-inter">
        <div class="flex items-center gap-3 px-4 border-b border-gray-100">${icon('search', 'w-5 h-5 text-gray-400')}<input id="palette-q" placeholder="Search pages, clients…" class="flex-1 h-14 text-base focus:outline-none"/><kbd class="text-xs text-gray-400 border border-gray-200 rounded px-1.5">esc</kbd></div>
        <div id="palette-list" class="max-h-96 overflow-y-auto py-2">${items.map((i) => `<a href="${i.href}" data-palette-item class="flex items-center gap-3 px-4 py-2.5 hover:bg-primary-lightest"><span class="text-primary-base">${icon(i.icon, 'w-4 h-4')}</span><span class="flex-1 text-sm text-gray-800">${esc(i.label)}</span><span class="text-xs text-gray-400">${esc(i.sub)}</span></a>`).join('')}</div>
      </div></div>`;
    const q = $('#palette-q'); q.focus();
    q.addEventListener('input', () => $$('[data-palette-item]').forEach((a) => a.classList.toggle('hidden', !a.textContent.toLowerCase().includes(q.value.toLowerCase()))));
    q.addEventListener('keydown', (e) => { if (e.key === 'Enter') { const f = $$('[data-palette-item]').find((a) => !a.classList.contains('hidden')); if (f) { location.hash = f.getAttribute('href'); closeModal(); } } });
  }

  /* Canned MAX replies keyed by keyword. */
  function maxReply(q) {
    const s = q.toLowerCase();
    if (/deadline|due|overdue/.test(s)) return 'You have <b>10 overdue items</b>. The most urgent are Bianca Moreno\'s return review and Dana Whitaker\'s missing 1099. Want me to send reminders to both clients?';
    if (/proposal/.test(s)) return 'Bianca Moreno\'s proposal ($2,400, advisory + 1040) is ready for review. I can send it for e-signature as soon as you approve.';
    if (/strateg|tax planning|real estate/.test(s)) return 'Here are three planning ideas worth raising: <ol class="list-decimal ml-5 mt-1"><li>Cost segregation on rental property</li><li>Accountable plan for home-office reimbursements</li><li>Timing of estimated payments to avoid penalties</li></ol>';
    return 'Got it. I\'ve looked through your firm data — here\'s a first pass. Tell me which client to focus on and I\'ll take it from there.';
  }

  function chatSubmit(form) {
    const input = form.querySelector('input, textarea'); const q = input.value.trim(); if (!q) return;
    input.value = '';
    if (form.dataset.chatForm === 'max') {
      $('#max-home')?.classList.add('hidden'); $('#max-below')?.classList.add('hidden');
      const thread = $('#max-thread'); thread.classList.remove('hidden');
      thread.insertAdjacentHTML('beforeend', `<div class="flex justify-end"><div class="max-w-[70%] rounded-2xl rounded-br-sm bg-primary-lighter px-4 py-2.5 text-[15px] text-gray-900">${esc(q)}</div></div>`);
      const id = 'r' + Date.now();
      thread.insertAdjacentHTML('beforeend', `<div class="flex gap-3"><span class="h-8 w-8 shrink-0 rounded-lg bg-primary-darker text-white flex items-center justify-center">${icon('robot', 'w-5 h-5')}</span><div id="${id}" class="max-w-[75%] text-[15px] text-gray-800 leading-relaxed pt-1"><span class="typing"><span></span><span></span><span></span></span></div></div>`);
      thread.parentElement.appendChild(form); // keep composer under the thread
      setTimeout(() => { $('#' + id).innerHTML = maxReply(q); $('#max-main').scrollTop = 1e6; }, 900);
    } else {
      const log = form.querySelector('[data-chat-log]');
      log.insertAdjacentHTML('beforeend', `<p class="text-gray-800"><b>You:</b> ${esc(q)}</p><p class="text-gray-600"><b class="text-primary-darker">MAX:</b> <span class="typing"><span></span><span></span><span></span></span></p>`);
      const last = log.lastElementChild.querySelector('.typing');
      setTimeout(() => { last.outerHTML = maxReply(q); }, 800);
    }
  }

  function openThread(i) {
    const m = D.messages[i];
    $('#thread-view').className = 'flex-1 flex flex-col bg-white';
    $('#thread-view').innerHTML = `<div class="flex items-center gap-3 px-6 h-16 border-b border-gray-200">${U.avatar(m.name, 'gray')}<div><p class="font-semibold">${esc(m.name)}</p><p class="text-xs text-gray-500">Client</p></div><span class="flex-1"></span><button data-toast="Conversation archived" class="text-gray-500">${icon('archive', 'w-5 h-5')}</button></div>
      <div id="thread-msgs" class="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
        <div class="flex gap-3">${U.avatar(m.name, 'gray', 'h-8 w-8 text-[10px]')}<div class="rounded-2xl rounded-tl-sm bg-white border border-gray-200 px-4 py-2.5 text-sm max-w-md">${esc(m.text)}<p class="text-[10px] text-gray-400 mt-1">${m.date}</p></div></div>
      </div>
      <form data-reply class="flex items-center gap-2 p-4 pr-24 border-t border-gray-200"><input placeholder="Write a reply…" class="flex-1 h-10 rounded-full border border-gray-300 px-4 text-sm"/><button data-toast="MAX drafted a reply" type="button" class="h-10 px-3 rounded-full border border-gray-300 text-sm text-primary-base inline-flex items-center gap-1">${icon('sparkles', 'w-4 h-4')}Draft with MAX</button><button class="h-10 w-10 rounded-full bg-primary-darker text-white flex items-center justify-center">${icon('send', 'w-4 h-4')}</button></form>`;
  }

  /* ------------------------------------------------------------------ events */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-tab],[data-toast],[data-modal],[data-menu],[data-select-option],[data-toggle-class],[data-collapse],[data-palette],[data-palette-item],[data-modal-close],[data-dismiss],[data-remove-row],[data-star],[data-check],[data-expand],[data-mark-read],[data-cal-nav],[data-open-thread],[data-suggest],[data-new-session],[data-load-session],[data-timer],[role="switch"],[data-select-all]');

    // close menus when clicking outside
    if (!e.target.closest('[data-menu-panel]') && !(t && t.dataset.menu)) $$('[data-menu-panel]').forEach((p) => p.classList.add('hidden'));
    if (e.target.matches('[data-modal-backdrop]')) return closeModal();
    if (!t) return;

    if (t.dataset.tab !== undefined) {
      const box = t.closest('[data-tabs]'); const on = (box.dataset.on || '').split(' ').filter(Boolean), off = (box.dataset.off || '').split(' ').filter(Boolean);
      $$('[data-tab]', box).forEach((b) => { b.classList.remove(...on); b.classList.add(...off); });
      t.classList.remove(...off); t.classList.add(...on);
      const grp = box.dataset.tabs, key = t.dataset.tab;
      $$(`[data-panel-of="${grp}"]`).forEach((p) => p.classList.toggle('hidden', p.dataset.panel !== key));
      if (box.dataset.filterRows) $$('[data-row]', $(box.dataset.filterRows)).forEach((r) => r.classList.toggle('hidden', key !== 'all' && r.dataset[box.dataset.attr] !== key));
      if (box.dataset.view) { const g = $(`[data-view-target="${box.dataset.view}"]`); if (g) g.className = key === '1' ? g.dataset.listClass : g.dataset.gridClass; }
      return;
    }
    if (t.matches('[role="switch"]')) {
      const on = t.getAttribute('aria-checked') !== 'true'; t.setAttribute('aria-checked', on);
      const msg = on ? t.dataset.toastOn : t.dataset.toastOff; if (msg) toast(msg);
      return;
    }
    if (t.dataset.menu) { const p = $('#' + t.dataset.menu); const was = p.classList.contains('hidden'); $$('[data-menu-panel]').forEach((x) => x.classList.add('hidden')); p.classList.toggle('hidden', !was); return; }
    if (t.hasAttribute('data-select-option')) { const w = t.closest('.relative'); w.querySelector('[data-select-value]').textContent = t.textContent; t.closest('[data-menu-panel]').classList.add('hidden'); return; }
    if (t.dataset.modal) { e.preventDefault(); return openModal(JSON.parse(t.dataset.modal)); }
    if (t.hasAttribute('data-modal-close')) return closeModal();
    if (t.hasAttribute('data-palette')) return openPalette();
    if (t.hasAttribute('data-palette-item')) return setTimeout(closeModal);
    if (t.hasAttribute('data-collapse')) return $('#sidebar').classList.toggle('collapsed');
    if (t.dataset.toggleClass) { const [sel, cls] = t.dataset.toggleClass.split('|'); return $(sel)?.classList.toggle(cls); }
    if (t.hasAttribute('data-dismiss')) return t.closest('[data-dismissible]')?.remove();
    if (t.hasAttribute('data-remove-row')) { const r = t.closest('[data-row]'); if (r) { r.style.transition = 'opacity .2s'; r.style.opacity = '0'; setTimeout(() => r.remove(), 200); } return toast('Removed (prototype — nothing was deleted)'); }
    if (t.hasAttribute('data-star')) { const on = !t.classList.contains('text-amber-400'); t.classList.toggle('text-amber-400', on); t.classList.toggle('text-gray-300', !on); t.innerHTML = icon(on ? 'starSolid' : 'star', t.querySelector('svg').getAttribute('class')); return; }
    if (t.hasAttribute('data-check')) {
      const on = t.getAttribute('aria-checked') !== 'true'; t.setAttribute('aria-checked', on);
      t.classList.toggle('bg-emerald-500', on); t.classList.toggle('border-emerald-500', on); t.innerHTML = on ? icon('check', 'w-3 h-3') : '';
      t.closest('[data-item]').classList.toggle('is-done', on); if (on) toast('Marked as done');
      return;
    }
    if (t.hasAttribute('data-expand')) { const it = t.closest('[data-item]'); const x = it.querySelector('[data-expandable]'); x.classList.toggle('hidden'); it.querySelectorAll('.transition-transform').forEach((c) => c.classList.toggle('rotate-90', !x.classList.contains('hidden'))); return; }
    if (t.hasAttribute('data-mark-read')) { $$('[data-notif]').forEach((n) => n.classList.replace('bg-blue-50', 'bg-white')); $('#notif-badge')?.remove(); return toast('All notifications marked as read'); }
    if (t.dataset.calNav) {
      const box = $('#mini-cal'); let y = +box.dataset.y, m = +box.dataset.m + +t.dataset.calNav;
      if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; }
      box.dataset.y = y; box.dataset.m = m; box.innerHTML = P.calendar.miniCalendar(y, m); return;
    }
    if (t.dataset.openThread !== undefined) { t.querySelector('[data-unread]')?.remove(); t.querySelectorAll('.font-bold,.font-semibold').forEach((el) => el.classList.remove('font-bold', 'font-semibold', 'text-primary-darker')); return openThread(+t.dataset.openThread); }
    if (t.dataset.suggest) { const f = $('[data-chat-form="max"]'); if (f) { f.querySelector('textarea').value = t.dataset.suggest; chatSubmit(f); } return; }
    if (t.hasAttribute('data-new-session')) return route();
    if (t.dataset.loadSession) { route(); const f = $('[data-chat-form="max"]'); f.querySelector('textarea').value = t.dataset.loadSession; chatSubmit(f); return; }
    if (t.hasAttribute('data-timer')) {
      const out = t.previousElementSibling;
      if (t._iv) { clearInterval(t._iv); t._iv = null; t.textContent = 'Start timer'; return toast('Time entry saved (prototype)'); }
      let s = 0; t.textContent = 'Stop timer';
      t._iv = setInterval(() => { s++; out.textContent = new Date(s * 1000).toISOString().slice(11, 19); if (!document.body.contains(t)) clearInterval(t._iv); }, 1000);
      return;
    }
    if (t.dataset.selectAll) return;
    if (t.dataset.toast) { e.preventDefault(); return toast(t.dataset.toast); }
  });

  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.dataset.selectAll) $$('input[type=checkbox]', $(t.dataset.selectAll)).forEach((c) => (c.checked = t.checked));
  });

  document.addEventListener('input', (e) => {
    const t = e.target; if (!t.dataset.search) return;
    const q = t.value.toLowerCase(); const box = $(t.dataset.search); if (!box) return;
    $$('[data-row]', box).forEach((r) => r.classList.toggle('hidden', !r.textContent.toLowerCase().includes(q)));
  });

  document.addEventListener('submit', (e) => {
    const f = e.target;
    if (f.dataset.chatForm) { e.preventDefault(); return chatSubmit(f); }
    if (f.hasAttribute('data-reply')) {
      e.preventDefault(); const i = f.querySelector('input'); if (!i.value.trim()) return;
      $('#thread-msgs').insertAdjacentHTML('beforeend', `<div class="flex justify-end"><div class="rounded-2xl rounded-tr-sm bg-primary-darker text-white px-4 py-2.5 text-sm max-w-md">${esc(i.value)}<p class="text-[10px] text-white/60 mt-1">Just now</p></div></div>`);
      i.value = '';
    }
  });

  // Enter submits the MAX textarea (Shift+Enter for newline)
  document.addEventListener('keydown', (e) => {
    if (e.target.matches('[data-chat-form] textarea') && e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); chatSubmit(e.target.form); }
    if ((e.metaKey || e.ctrlKey) && (e.key === 's' || e.key === 'k')) { e.preventDefault(); openPalette(); }
    if (e.key === 'Escape') { closeModal(); $$('[data-menu-panel]').forEach((p) => p.classList.add('hidden')); }
  });

  /* Kanban drag & drop (dashboard → Client work tab) */
  document.addEventListener('dragstart', (e) => { const c = e.target.closest?.('.kanban-card'); if (c) { c.classList.add('dragging'); window.__drag = c; } });
  document.addEventListener('dragend', () => { window.__drag?.classList.remove('dragging'); $$('.kanban-col').forEach((c) => c.classList.remove('drag-over')); });
  document.addEventListener('dragover', (e) => { const col = e.target.closest?.('.kanban-col'); if (col && window.__drag) { e.preventDefault(); $$('.kanban-col').forEach((c) => c.classList.toggle('drag-over', c === col)); } });
  document.addEventListener('drop', (e) => {
    const col = e.target.closest?.('.kanban-col'); const card = window.__drag; if (!col || !card) return;
    e.preventDefault(); col.appendChild(card); window.__drag = null;
    $$('.kanban-col').forEach((c) => { c.classList.remove('drag-over'); c.querySelector('[data-count]').textContent = c.querySelectorAll('.kanban-card').length; });
    toast('Moved to “' + col.querySelector('h4').textContent + '”');
  });

  route();
})();
