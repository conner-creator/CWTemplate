(function () {
  const { ui: U, data: D } = window.CW;
  const { esc } = U;

  function briefingActions() {
    return `<div class="space-y-0.5 text-sm text-gray-700 font-inter">
      ${D.briefing.map((b, i) => `
        <div data-item class="-mx-2 flex items-start gap-2 rounded-lg px-2 py-1.5 hover:bg-gray-50">
          <button type="button" role="checkbox" aria-checked="false" data-check class="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-gray-300 bg-white text-white"></button>
          <div class="min-w-0 flex-1">
            <p class="leading-6"><strong class="font-bold text-gray-900">${esc(b.lead)}</strong>${b.rest}
              <span class="whitespace-nowrap"><button type="button" data-expand class="ml-1.5 inline-flex items-center rounded-full bg-navigator px-2 py-px text-xs font-semibold text-white">${b.follow} follow-ups</button><button type="button" data-expand class="ml-1 inline-flex align-middle text-gray-400 transition-transform">${icon('chevronRight', 'w-4 h-4')}</button></span>
            </p>
            <ul data-expandable class="hidden mt-2 mb-1 space-y-1.5 pl-1">
              ${b.followups.map((f) => `<li class="flex items-center gap-2 text-gray-600"><span class="h-1.5 w-1.5 rounded-full bg-primary-light"></span>${esc(f)}<button type="button" data-toast="MAX will handle: ${esc(f)}" class="ml-auto text-xs text-primary-base font-medium hover:underline">Do it</button></li>`).join('')}
            </ul>
          </div>
        </div>`).join('')}
    </div>
    <form data-chat-form="briefing" class="mt-4">
      <div class="flex min-w-0 items-center gap-2 rounded-full border border-gray-300 bg-white pl-4 pr-1.5 py-1 focus-within:border-primary-light focus-within:shadow-[0_0_0_3px_rgba(79,70,229,0.12)]">
        <input type="text" placeholder="Type your response or ask MAX anything..." class="h-8 min-w-0 w-full flex-1 border-0 bg-transparent text-sm placeholder-gray-400 focus:outline-none font-inter" />
        <button type="button" class="flex h-8 w-8 items-center justify-center text-gray-400 hover:text-gray-600">${icon('mic', 'w-5 h-5')}</button>
        <button type="submit" class="flex h-8 w-8 items-center justify-center rounded-full bg-primary-darker text-white">${icon('arrowUp', 'w-4 h-4')}</button>
      </div>
      <div data-chat-log class="mt-3 space-y-2 text-sm font-inter"></div>
    </form>`;
  }

  function briefingClientWork() {
    const stats = [
      ['listBullet', '8', 'Pending to-dos', '<span class="text-red-600">8 overdue</span>'],
      ['pen', '20', 'Awaiting e-signature', 'Oldest sent 1562 days ago'],
      ['doc', '39', 'Intake forms pending', '39 awaiting client'],
      ['dollar', '9', 'Pending proposals', '$13,020 awaiting approval'],
    ];
    const cols = D.kanban.columns;
    return `<div class="grid grid-cols-2 xl:grid-cols-4 gap-2.5 font-inter">
        ${stats.map(([ic, n, l, s]) => `<button type="button" data-toast="Opening ${l}" class="flex items-center gap-3 rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-left hover:border-primary-light">
          <span class="h-8 w-8 rounded-md bg-primary-lightest text-primary-base flex items-center justify-center border border-primary-lighter">${icon(ic, 'w-4 h-4')}</span>
          <span class="flex-1 min-w-0"><span class="block text-sm text-gray-800"><b class="text-lg text-gray-900 mr-1">${n}</b>${l}</span><span class="block text-xs text-gray-500 truncate">${s}</span></span>
          ${icon('chevronRight', 'w-4 h-4 text-gray-300')}</button>`).join('')}
      </div>
      <div class="mt-4 flex flex-wrap items-center gap-2.5 font-inter text-sm">
        <div class="relative w-80">${U.selectPill('', D.kanban.workflow, ['Individual Tax Preparation Workflow', 'Client Onboarding', 'Bookkeeping Monthly Close'], 'w-80').replace('rounded-full', 'rounded-md').replace('h-10', 'h-9')}</div>
        <label class="relative flex items-center w-52"><span class="absolute left-3 text-gray-400">${icon('search', 'w-4 h-4')}</span><input data-search="#kanban" placeholder="Type a client name.." class="w-full h-9 pl-9 pr-3 rounded-md border border-gray-200 text-sm focus:outline-none focus:border-primary-light"/></label>
        ${U.btnOutline('Filters', '', 'filter')}
        ${U.btnOutline('Sort: Default', '', 'chevronDown')}
        ${U.btnOutline('Automations', 'data-toast="No automations on this workflow yet"', 'bolt').replace('</button>', '<span class="ml-1 rounded-full bg-indigo-100 text-indigo-600 text-xs px-1.5">0</span></button>')}
        <span class="ml-auto">${U.btnNavy('Start Client Work', U.modal('Start Client Work', [{ label: 'Client', type: 'text' }, { label: 'Job title', type: 'text' }, { label: 'Due date', type: 'date' }], 'Start'))}</span>
      </div>
      <div id="kanban" class="mt-3 grid grid-cols-4 gap-3">
        ${cols.map((c, ci) => `<div class="kanban-col rounded-lg bg-gray-100/80 p-3 min-h-[230px]" data-col="${ci}">
          <div class="flex items-start justify-between gap-2 mb-3"><h4 class="text-sm font-semibold text-gray-800 leading-snug">${esc(c.name)}</h4><span data-count class="rounded-full bg-gray-200 px-2 text-xs font-semibold text-gray-500">${c.cards.length}</span></div>
          ${c.cards.map((k) => `<div class="kanban-card bg-white rounded-lg border border-gray-200 p-3 shadow-xs cursor-grab" draggable="true" data-row>
            <div class="flex items-center gap-2">${U.avatar(k.client, 'lav', 'h-6 w-6 text-[10px]')}<span class="text-sm text-gray-700 flex-1 truncate">${esc(k.client)}</span><span class="text-xs font-semibold rounded-full bg-yellow-100 text-yellow-700 px-2 py-0.5">${k.priority}</span></div>
            <p class="mt-3 font-semibold text-gray-900">${esc(k.title)}</p><p class="mt-3 text-sm text-gray-500">${esc(k.desc)}</p>
            <div class="mt-4 flex items-center gap-2 text-sm"><span class="text-red-600 font-medium flex-1">${k.due}</span>${k.overdue ? '<span class="text-xs font-semibold rounded-full bg-red-50 text-red-600 px-2 py-0.5">Overdue</span>' : ''}${U.avatar(k.client, 'lav', 'h-5 w-5 text-[9px]')}</div>
          </div>`).join('')}
        </div>`).join('')}
      </div>
      <div class="mt-4 flex items-center justify-between font-inter">
        <button type="button" ${U.modal('Add step', [{ label: 'Step name', type: 'text' }], 'Add')} class="inline-flex items-center gap-1.5 rounded-md border border-dashed border-primary-light px-3 py-1.5 text-sm text-primary-base">${icon('plus', 'w-4 h-4')}Add step</button>
        <div class="flex items-center gap-3 text-sm text-gray-500">Steps 1–4 of 14
          <button class="h-8 w-8 rounded-md border border-gray-200 text-gray-300 flex items-center justify-center">${icon('chevronLeft', 'w-4 h-4')}</button>
          <button class="h-8 w-8 rounded-md border border-gray-200 text-gray-700 flex items-center justify-center" data-toast="Next steps">${icon('chevronRight', 'w-4 h-4')}</button></div>
      </div>`;
  }

  function panelCard(title, ico, link, body, extra = '') {
    return `<div class="bg-white rounded-lg border border-gray-200 shadow-xs overflow-hidden">
      <div class="px-5 py-3 border-b border-gray-200 flex items-center justify-between font-inter">
        <div class="flex items-center gap-2"><span class="text-primary-base">${icon(ico, 'w-4 h-4')}</span><h3 class="font-semibold text-gray-900 text-sm">${title}</h3>${extra}</div>
        ${link}
      </div>${body}</div>`;
  }

  function render() {
    const statuses = D.clients;
    const count = (s) => statuses.filter((c) => c.status === s).length;
    return `
    <div class="space-y-6">
      <div class="flex items-center gap-4">
        <div class="min-w-0 flex-1">
          <h1 class="text-xl font-semibold text-gray-900 font-inter">Good afternoon, ${D.user.first}</h1>
          <p class="mt-1 text-sm text-gray-500 font-inter">I've organized <strong class="font-semibold text-primary-base">3 items</strong> for review. No rush — whenever you're ready.</p>
        </div>
        <span class="text-xs text-gray-500 font-inter" data-today></span>
        ${U.btnOutline('Customize dashboard', 'data-toast="Drag cards to rearrange (prototype)"', 'grid')}
      </div>

      <div data-dismissible class="rounded-lg border border-gray-200 bg-white p-6 shadow-xs">
        <div class="mb-4 flex items-center">
          <h2 class="flex items-center gap-2.5 text-base font-semibold text-gray-900 font-inter"><span class="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-darker text-white">${icon('robot', 'w-5 h-5')}</span>Today's Briefing</h2>
          <button type="button" data-toast="MAX reviews your clients overnight and surfaces what needs you today." class="ml-3 mr-auto inline-flex h-[30px] items-center gap-1.5 rounded-full border border-gray-200 px-3 text-xs text-gray-600 font-inter">${icon('help', 'w-3.5 h-3.5')}How it works</button>
          <div class="flex items-center gap-3 text-gray-400"><button type="button" data-toast="Briefing options">${icon('dots', 'w-5 h-5')}</button><button type="button" data-dismiss>${icon('x', 'w-5 h-5')}</button></div>
        </div>
        <div class="mb-[18px] grid grid-cols-2 gap-1.5 rounded-xl bg-gray-100 p-1.5" role="tablist" data-tabs="briefing" data-on="bg-white text-gray-900 shadow-sm" data-off="text-gray-500">
          <button type="button" role="tab" data-tab="0" class="flex h-12 w-full items-center justify-center gap-2 rounded-lg text-[15px] font-semibold font-inter bg-white text-gray-900 shadow-sm"><span>Action items</span><span class="rounded-full px-2 py-px text-xs font-bold bg-navigator text-white">3</span></button>
          <button type="button" role="tab" data-tab="1" class="flex h-12 w-full items-center justify-center gap-2 rounded-lg text-[15px] font-semibold font-inter text-gray-500"><span>Client work</span></button>
        </div>
        <div data-panel-of="briefing" data-panel="0">${briefingActions()}</div>
        <div data-panel-of="briefing" data-panel="1" class="hidden">${briefingClientWork()}</div>
      </div>

      <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div class="lg:col-span-8 flex flex-col gap-6">
          ${panelCard("Today's Schedule", 'calendar', '<a href="#/calendar" class="text-xs text-primary-base font-medium font-inter">View Calendar</a>',
            `<div class="flex min-h-60 flex-col items-center justify-center text-center p-6">${icon('calendar', 'w-9 h-9 text-gray-300')}<p class="mt-3 text-xs text-gray-500 font-inter">No appointments today — enjoy the breathing room.</p><a href="#/calendar" class="mt-3 text-xs text-primary-base font-medium font-inter">Open Calendar</a></div>`)}

          <div class="font-inter">
            <h2 class="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">Firm Snapshot</h2>
            <div class="grid grid-cols-2 xl:grid-cols-4 gap-3">
              ${[['users', 'Active Clients', '13'], ['userPlus', 'Leads Found', '0'], ['dollar', 'Revenue MTD', '$0.00'], ['clock', 'Avg Response', '—']].map(([ic, l, v]) => `
                <article class="rounded-lg border border-gray-200 bg-white px-3.5 py-3"><div class="flex items-center gap-2 text-gray-500">${icon(ic, 'w-3.5 h-3.5')}<span class="text-11">${l}</span></div><p class="mt-1.5 text-lg font-bold text-gray-900">${v}</p></article>`).join('')}
            </div>
          </div>

          ${panelCard('Upcoming Deadlines', 'target', '<a href="#/clienthub/tasks" class="text-xs text-primary-base font-medium font-inter">View All</a>',
            `<div class="divide-y divide-gray-200 max-h-[364px] overflow-y-auto scrollbar-v2 font-inter">${D.deadlines.map(([d, t]) => `<div class="flex items-center gap-6 px-5 py-2.5 hover:bg-gray-50"><span class="w-12 text-xs font-mono text-gray-500">${d}</span><span class="flex-1 text-sm text-gray-800">${esc(t)}</span><span class="text-xs text-red-600">Overdue</span></div>`).join('')}</div>`)}

          ${panelCard('Client Activity &amp; Status', 'filter', '<div class="flex items-center gap-3 font-inter"><button data-toast="Export started (prototype)" class="text-xs text-gray-500 inline-flex items-center gap-1">' + icon('download', 'w-3.5 h-3.5') + 'Export</button><a href="#/clienthub/clients" class="text-xs text-primary-base font-medium">View All</a></div>',
            `<div class="px-5 py-3 border-b border-gray-200 flex gap-2 font-inter" data-tabs="client-status" data-filter-rows="#client-activity" data-attr="status" data-on="bg-primary-base text-white border-primary-base" data-off="bg-gray-50 text-gray-500 border-gray-200">
              ${[['all', 'All', statuses.length], ['active', 'Active', count('active')], ['inactive', 'Inactive', count('inactive')], ['pending', 'Pending', count('pending')]].map(([k, l, n], i) => `<button type="button" data-tab="${k}" class="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs ${i === 0 ? 'bg-primary-base text-white border-primary-base' : 'bg-gray-50 text-gray-500 border-gray-200'}">${icon('users', 'w-3.5 h-3.5')}${l}<span class="opacity-80">${n}</span></button>`).join('')}
            </div>
            <div id="client-activity" class="divide-y divide-gray-200 max-h-[360px] overflow-y-auto scrollbar-v2 font-inter">
              ${statuses.map((c) => `<div data-row data-status="${c.status}" class="flex items-center gap-3 px-5 py-3">
                ${U.avatar(c.name, 'lav')}
                <div class="flex-1 min-w-0"><p class="text-sm font-medium text-gray-900">${esc(c.name)}</p>
                  <p class="mt-0.5 flex items-center gap-3 text-[10px] text-gray-500"><span class="inline-flex items-center gap-1">${icon('clock', 'w-3 h-3')}Login: ${c.login}</span><span class="inline-flex items-center gap-1">${icon('upload', 'w-3 h-3')}Upload: ${c.upload}</span></p></div>
                <span class="text-xs text-gray-600 inline-flex items-center gap-1.5"><span class="h-1.5 w-1.5 rounded-full ${c.status === 'active' ? 'bg-emerald-500' : c.status === 'pending' ? 'bg-amber-400' : 'bg-gray-300'}"></span>${c.status[0].toUpperCase() + c.status.slice(1)}</span>
              </div>`).join('')}
            </div>`, '<span class="ml-1 rounded-full bg-gray-100 px-2 text-xs text-gray-500">' + statuses.length + '</span>')}
        </div>

        <div class="lg:col-span-4 flex flex-col gap-6">
          ${panelCard('Recent Messages', 'chatBubble', '<a href="#/clienthub/inbox" class="text-xs text-primary-base font-medium font-inter">Open Inbox</a>',
            `<div class="divide-y divide-gray-200 max-h-60 overflow-y-auto scrollbar-v2 font-inter">${D.messages.map((m) => `<a href="#/clienthub/inbox" class="flex gap-3 px-5 py-3 hover:bg-gray-50">${U.avatar(m.name, 'gray')}<div class="min-w-0 flex-1"><div class="flex justify-between gap-2"><p class="text-sm font-medium text-gray-900 truncate">${esc(m.name)}</p><span class="text-[10px] text-gray-500 whitespace-nowrap">${m.date}</span></div><p class="text-xs text-gray-500 truncate">${esc(m.text)}</p></div></a>`).join('')}</div>`)}

          ${panelCard('New Prospects', 'building', '<a href="#/clienthub/prospects" class="text-xs text-primary-base font-medium font-inter">View All</a>',
            `<div class="divide-y divide-gray-200 max-h-[330px] overflow-y-auto scrollbar-v2 font-inter">${D.prospects.map(([n, co, d]) => `<a href="#/clienthub/prospects" class="flex gap-3 px-3 py-3 hover:bg-gray-50">${U.avatar(n, 'orange')}<div class="min-w-0 flex-1"><p class="text-sm font-medium text-gray-900">${esc(n)} <span class="ml-1 rounded bg-emerald-50 text-emerald-600 text-[9px] font-bold px-1.5 py-0.5 align-middle">HIGH</span></p><p class="text-xs text-gray-500">${esc(co)}</p></div><span class="text-[10px] text-gray-500 whitespace-nowrap pt-5">${d}</span></a>`).join('')}</div>`,
            '<span class="ml-1 rounded-full bg-amber-400 px-2 text-[10px] font-bold text-white">1331</span>')}
        </div>
      </div>
    </div>`;
  }

  window.CW.pages.dashboard = { title: 'Dashboard', render };
})();
