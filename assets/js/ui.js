/* Shared UI builders. Each returns an HTML string; behaviour is wired in app.js through data-* attributes. */
(function () {
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const initials = (n) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join('');
  const json = (o) => esc(JSON.stringify(o));

  const U = {
    esc, initials, json,

    avatar(name, variant = 'gray', size = 'h-9 w-9 text-xs') {
      const v = {
        gray: 'bg-gray-100 text-gray-500',
        lav: 'bg-indigo-50 text-indigo-400 border border-indigo-100',
        orange: 'bg-orange-100 text-orange-500',
        navy: 'bg-primary-lighter text-primary-darker',
      }[variant];
      return `<span class="${size} ${v} shrink-0 inline-flex items-center justify-center rounded-full font-medium font-inter">${initials(name)}</span>`;
    },

    pageTitle(title, tabsHtml = '', right = '') {
      return `<div class="flex items-center justify-between gap-4 mb-6">
        <div class="flex items-center gap-8 min-w-0">
          <h1 class="text-2xl font-bold text-brand-orange whitespace-nowrap">${esc(title)}</h1>
          ${tabsHtml}
        </div>
        <div class="flex items-center gap-3">${right}</div>
      </div>`;
    },

    /* Underline tabs (Workflow / Payments / Forms / Playbooks style). */
    underlineTabs(group, tabs, active = 0, size = 'text-sm') {
      return `<div class="flex items-center gap-7 ${size} font-inter" data-tabs="${group}"
          data-on="text-primary-darker border-primary-darker font-semibold" data-off="text-gray-500 border-transparent font-medium">
        ${tabs.map((t, i) => `<button type="button" data-tab="${i}" class="pb-1 border-b-2 ${i === active ? 'text-primary-darker border-primary-darker font-semibold' : 'text-gray-500 border-transparent font-medium'} hover:text-primary-darker">${esc(t)}</button>`).join('')}
      </div>`;
    },

    /* Card-style tabs with a full-width underline (Blog / Calendar). */
    cardTabs(group, tabs, active = 0, disabledFrom = 99) {
      return `<div class="flex items-center gap-2 border-b border-gray-200 px-2 font-inter" data-tabs="${group}"
          data-on="text-primary-base border-primary-base" data-off="text-gray-600 border-transparent">
        ${tabs.map((t, i) => `<button type="button" data-tab="${i}" class="px-4 py-3.5 text-base border-b-2 -mb-px ${i === active ? 'text-primary-base border-primary-base' : 'border-transparent ' + (i >= disabledFrom ? 'text-gray-300' : 'text-gray-600')} font-medium">${esc(t)}</button>`).join('')}
      </div>`;
    },

    /* Segmented control: gray track with a white active pill. */
    segmented(group, items, active = 0, opts = {}) {
      const pad = opts.wide ? 'px-14 py-2' : 'px-3.5 py-1.5';
      const round = opts.square ? 'rounded-lg' : 'rounded-full';
      return `<div class="inline-flex items-center gap-1 bg-gray-200/80 p-1 ${round} text-sm font-inter" data-tabs="${group}"
          data-on="bg-white text-gray-900 shadow-sm" data-off="text-gray-500">
        ${items.map((t, i) => `<button type="button" data-tab="${i}" class="${pad} ${round} ${i === active ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'} hover:text-gray-900">${esc(t)}</button>`).join('')}
      </div>`;
    },

    searchPill(ph = 'Search', target = '', cls = 'w-72', rounded = 'rounded-full') {
      return `<label class="relative flex items-center ${cls}">
        <span class="absolute left-3.5 text-gray-500">${icon('search', 'w-5 h-5')}</span>
        <input type="text" placeholder="${esc(ph)}" ${target ? `data-search="${target}"` : ''}
          class="w-full h-10 pl-11 pr-4 ${rounded} border border-gray-200 bg-white text-[15px] placeholder-gray-500 focus:outline-none focus:border-primary-light focus:ring-2 focus:ring-primary-lighter" />
      </label>`;
    },

    selectPill(label, value, options = [], cls = 'w-72') {
      const id = 'sel-' + Math.random().toString(36).slice(2, 8);
      return `<div class="relative ${cls}">
        <button type="button" data-menu="${id}" class="w-full h-10 px-4 rounded-full border border-gray-200 bg-white flex items-center gap-3 text-[15px] text-gray-700">
          ${label ? `<span class="text-sm text-gray-500">${esc(label)}</span>` : ''}
          <span class="flex-1 text-left truncate" data-select-value>${esc(value)}</span>
          ${icon('chevronDown', 'w-4 h-4 text-gray-600')}
        </button>
        <div id="${id}" data-menu-panel class="hidden absolute z-30 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg py-1">
          ${(options.length ? options : [value]).map((o) => `<button type="button" data-select-option class="w-full text-left px-4 py-2 text-sm hover:bg-gray-50">${esc(o)}</button>`).join('')}
        </div>
      </div>`;
    },

    btnOrange(label, attrs = '', withPlus = false) {
      return `<button type="button" ${attrs} class="inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-brand-orange hover:bg-orange-400 text-white text-[15px] font-medium shadow-sm whitespace-nowrap">${withPlus ? icon('plus', 'w-5 h-5') : ''}${esc(label)}</button>`;
    },
    btnNavy(label, attrs = '', ico = 'plus') {
      return `<button type="button" ${attrs} class="inline-flex items-center gap-2 h-9 px-4 rounded-md bg-primary-darker hover:bg-primary-dark text-white text-sm font-medium whitespace-nowrap font-inter">${ico ? icon(ico, 'w-4 h-4') : ''}${esc(label)}</button>`;
    },
    btnOutline(label, attrs = '', ico = '') {
      return `<button type="button" ${attrs} class="inline-flex items-center gap-2 h-9 px-4 rounded-md bg-white border border-gray-200 hover:bg-gray-50 text-gray-800 text-sm font-medium whitespace-nowrap font-inter">${ico ? icon(ico, 'w-4 h-4') : ''}${esc(label)}</button>`;
    },

    toggle(on = false, green = false, attrs = '') {
      return `<button type="button" role="switch" aria-checked="${on}" ${attrs} class="cw-toggle ${green ? 'green' : ''}"></button>`;
    },

    viewToggle(group) {
      return `<div class="inline-flex rounded-md border border-gray-200 overflow-hidden" data-tabs="view-${group}" data-view="${group}"
          data-on="bg-white text-gray-700 shadow-inner border border-gray-400" data-off="bg-gray-50 text-gray-300 border border-transparent">
        <button type="button" data-tab="0" class="p-2 bg-white text-gray-700 shadow-inner border border-gray-400 rounded-md">${icon('grid', 'w-3.5 h-3.5')}</button>
        <button type="button" data-tab="1" class="p-2 bg-gray-50 text-gray-300 border border-transparent">${icon('list', 'w-3.5 h-3.5')}</button>
      </div>`;
    },

    tag(text, color = 'gray') {
      const c = { pink: 'text-pink-600 border-pink-400', red: 'text-red-600 border-red-400', gray: 'text-gray-600 border-gray-400', blue: 'text-blue-700 border-blue-300' }[color];
      return `<span class="inline-flex items-center h-6 px-2 rounded-full border ${c} text-xs bg-white">${esc(text)}</span>`;
    },

    illustration(kind = 'docs', cls = 'w-52') {
      if (kind === 'monitor') {
        return `<svg class="${cls}" viewBox="0 0 220 180" fill="none">
          <ellipse cx="110" cy="165" rx="95" ry="14" fill="#3f3d56"/>
          <rect x="20" y="10" width="180" height="110" rx="3" fill="#3f3d56"/><rect x="28" y="17" width="164" height="96" fill="#e6e6e6"/>
          <path d="M120 17c-20 30 10 60 72 96V17Z" fill="#fff" opacity=".7"/>
          <rect x="100" y="120" width="20" height="30" fill="#3f3d56"/>
          <circle cx="150" cy="35" r="6" fill="#2f2e41"/><rect x="146" y="41" width="9" height="24" rx="3" fill="#6c63ff" opacity=".7"/>
          <path d="M146 65l-3 30M155 65l2 30" stroke="#2f2e41" stroke-width="4"/>
          <path d="M160 70v80M180 70v80" stroke="#3f3d56" stroke-width="1.5"/>${[80, 92, 104, 116, 128, 140].map((y) => `<path d="M160 ${y}h20" stroke="#3f3d56" stroke-width="1.5"/>`).join('')}
        </svg>`;
      }
      return `<svg class="${cls}" viewBox="0 0 220 170" fill="none">
        <rect x="10" y="10" width="120" height="135" rx="8" fill="#fff" stroke="#e5e7eb" stroke-width="2"/>
        ${[35, 65, 95].map((y) => `<rect x="25" y="${y}" width="14" height="14" fill="#e5e7eb"/><rect x="48" y="${y + 3}" width="60" height="7" rx="3" fill="#f0f0f0"/>`).join('')}
        <rect x="90" y="40" width="100" height="70" rx="6" fill="#fff" stroke="#e5e7eb" stroke-width="2" transform="rotate(6 140 75)"/>
        <rect x="102" y="48" width="18" height="18" fill="#21226f"/><rect x="126" y="56" width="50" height="5" rx="2" fill="#e5e7eb"/><rect x="104" y="76" width="70" height="5" rx="2" fill="#e5e7eb"/><rect x="104" y="88" width="62" height="5" rx="2" fill="#e5e7eb"/>
        <circle cx="185" cy="60" r="7" fill="#2f2e41"/><rect x="178" y="68" width="14" height="36" rx="4" fill="#21226f"/>
        <path d="M181 104l-2 50M189 104l2 50" stroke="#2f2e41" stroke-width="5"/><path d="M150 158h60" stroke="#3f3d56"/>
      </svg>`;
    },

    emptyState(text, kind = 'docs') {
      return `<div class="flex flex-col items-center justify-center py-10 text-center">${U.illustration(kind)}<p class="mt-4 text-gray-700 text-lg">${esc(text)}</p></div>`;
    },

    modal(title, fields = [{ label: 'Name', type: 'text' }], submit = 'Create') {
      return `data-modal="${json({ title, fields, submit })}"`;
    },

    th(labels, cls = 'text-xs uppercase tracking-wide text-gray-500 font-medium') {
      return `<thead><tr class="text-left">${labels.map((l) => `<th class="px-6 py-4 ${cls}">${l}</th>`).join('')}</tr></thead>`;
    },

    card(inner, cls = '') {
      return `<div class="bg-white rounded-lg border border-gray-200 shadow-xs ${cls}">${inner}</div>`;
    },
  };

  window.CW = window.CW || {};
  window.CW.ui = U;
  window.CW.pages = window.CW.pages || {};
})();
