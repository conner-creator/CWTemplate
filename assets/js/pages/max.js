(function () {
  const { ui: U, data: D } = window.CW;
  const { esc } = U;
  const P = window.CW.pages;

  P.max = {
    title: 'MAX Intelligence',
    flush: true,
    render() {
      return `<div class="flex h-full">
        <aside id="max-sessions" class="w-[236px] shrink-0 bg-white border-r border-gray-200 flex flex-col font-inter">
          <div class="flex items-center gap-3 px-4 pt-4">
            <span class="h-12 w-12 rounded-xl bg-primary-darker text-white flex items-center justify-center">${icon('robot', 'w-7 h-7')}</span>
            <div class="flex-1"><p class="text-lg font-bold text-gray-900 leading-tight">MAX</p><p class="text-xs text-gray-500">Tax Intelligence</p></div>
            <button data-toggle-class="#max-sessions|hidden" class="text-gray-400">${icon('sidebar', 'w-4 h-4')}</button>
          </div>
          <div class="px-2.5 mt-4 space-y-2">
            <button data-new-session class="w-full h-9 rounded-md bg-primary-base hover:bg-primary-dark text-white text-sm font-medium flex items-center gap-2 px-4">${icon('plus', 'w-4 h-4')}New session</button>
            <label class="relative block"><span class="absolute left-2.5 top-2 text-gray-400">${icon('search', 'w-4 h-4')}</span><input data-search="#session-list" placeholder="Search sessions" class="w-full h-8 pl-8 pr-2 rounded-md border border-gray-200 text-sm"/></label>
          </div>
          <button class="mx-2.5 mt-3 flex items-center gap-2 px-2 py-2 text-sm font-medium text-gray-800">${icon('list', 'w-4 h-4 text-gray-500')}All conversations<span class="ml-auto text-xs text-gray-400">112</span>${icon('chevronDown', 'w-3 h-3 text-gray-400')}</button>
          <div id="session-list" class="flex-1 overflow-y-auto scrollbar-v2 px-2.5 pb-3">
            ${D.sessions.map(([g, items]) => `<p class="px-2 mt-3 mb-1 text-xs text-gray-500">${g}</p>${items.map(([t, d]) => `<button data-row data-load-session="${esc(t)}" class="w-full flex items-center gap-2 px-2 py-2 rounded-md hover:bg-gray-50 text-sm text-gray-700">${icon('globe', 'w-4 h-4 text-gray-400')}<span class="flex-1 text-left truncate">${esc(t)}</span><span class="text-xs text-gray-400">${d}</span></button>`).join('')}`).join('')}
          </div>
          <div class="m-2.5 rounded-lg border border-gray-200 px-3 py-2 text-xs text-emerald-700 flex items-center gap-2"><span class="h-2 w-2 rounded-full bg-emerald-500"></span>Knowledge base updated today</div>
        </aside>

        <section class="flex-1 min-w-0 flex flex-col font-inter">
          <div class="flex justify-end gap-7 px-10 pt-4 text-sm text-gray-800">
            <button data-toast="MAX uses your firm data plus tax research to answer and act." class="inline-flex items-center gap-1.5">${icon('help', 'w-4 h-4 text-gray-500')}How MAX works</button>
            <button data-toast="1 automation is on">Automations <span class="ml-1 rounded-full bg-gray-100 px-1.5 text-xs">1</span></button>
            <button data-toast="Skill library">Skills</button><button data-toast="MAX memory">Memory</button>
          </div>
          <div id="max-main" class="flex-1 overflow-y-auto scrollbar-v2 px-10 pb-10">
            <div id="max-home">
              <p class="mt-6 text-sm text-gray-500" data-today></p>
              <h1 class="text-2xl font-semibold text-gray-900 mt-1">Good afternoon, ${D.user.first}</h1>
            </div>
            <div id="max-thread" class="hidden mt-6 space-y-4"></div>
            <form data-chat-form="max" class="mt-6 rounded-xl border border-gray-200 bg-white shadow-xs">
              <textarea rows="2" placeholder="Ask anything, or type / for skills" class="w-full resize-none rounded-t-xl px-4 pt-3 text-[15px] focus:outline-none placeholder-gray-400"></textarea>
              <div class="flex items-center gap-2 px-3 pb-3">
                <button type="button" class="h-8 w-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500">${icon('plus', 'w-4 h-4')}</button>
                <button type="button" class="h-8 w-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500">${icon('dots', 'w-4 h-4')}</button>
                <span class="flex-1"></span>
                <button type="button" class="text-gray-500">${icon('help', 'w-5 h-5')}</button>
                <button type="button" class="text-gray-500 mx-2">${icon('mic', 'w-5 h-5')}</button>
                <button type="submit" class="h-8 w-8 rounded-full bg-primary-darker text-white flex items-center justify-center">${icon('arrowUp', 'w-4 h-4')}</button>
              </div>
            </form>
            <div id="max-below">
              <div class="mt-4 flex flex-wrap gap-2 items-center">${D.suggestions.map((s) => `<button data-suggest="${esc(s)}" class="rounded border border-gray-300 bg-white px-3 py-1.5 text-xs text-gray-700 hover:border-primary-light">${esc(s)}</button>`).join('')}<button class="text-sm text-primary-base font-medium" data-toast="More suggestions">View more</button></div>
              <div class="mt-12 grid grid-cols-12 gap-10">
                <div class="col-span-12 xl:col-span-7">
                  <div class="flex justify-between mb-3"><h2 class="font-semibold text-gray-900">Skills</h2><button class="text-sm text-primary-base" data-toast="Skill library">View library</button></div>
                  <div class="grid grid-cols-2 gap-4">${D.skills.map(([ic, t, d]) => `<button data-suggest="${esc(t)}" class="text-left rounded-lg border border-gray-200 bg-white p-5 hover:border-primary-light hover:shadow-sm">
                    <div class="flex justify-between"><span class="h-7 w-7 rounded-md bg-primary-lighter text-primary-base flex items-center justify-center">${icon(ic, 'w-4 h-4')}</span><span class="rounded bg-primary-lighter text-primary-dark text-xs px-1.5 py-0.5">Autonomous</span></div>
                    <p class="mt-4 font-medium text-gray-900">${esc(t)}</p><p class="mt-1 text-sm text-gray-500 line-clamp-2">${esc(d)}</p></button>`).join('')}</div>
                </div>
                <div class="col-span-12 xl:col-span-5">
                  <div class="flex justify-between mb-3"><h2 class="font-semibold text-gray-900">Automations</h2><button class="text-sm text-primary-base" data-toast="Manage automations">Manage</button></div>
                  <div class="rounded-lg border border-gray-200 bg-white p-5 flex gap-3"><span class="mt-2 h-2 w-2 rounded-full bg-emerald-500"></span><div><p class="font-medium text-gray-900">Draft replies to client messages</p><p class="text-xs text-gray-500 mt-1">Real time · When a client sends a message in Client Hub</p><p class="text-xs text-gray-500 mt-1">Always on</p></div></div>
                </div>
              </div>
            </div>
          </div>
          <p class="text-center text-xs text-gray-400 py-2">MAX uses AI-powered tax intelligence. Not a substitute for professional judgment.</p>
        </section>
      </div>`;
    },
  };

  const agentCard = (o) => `
    <div class="rounded-xl overflow-hidden bg-white shadow-sm border border-gray-100 flex flex-col">
      <div class="stripes ${o.bg} px-6 pt-5 pb-8 text-white">
        <div class="flex justify-between items-start">
          <span class="inline-flex items-center gap-1.5 rounded-full bg-white/20 border border-white/30 px-2.5 py-1 text-xs font-bold tracking-wide">${icon(o.badgeIcon, 'w-3.5 h-3.5')}${o.badge}</span>
          ${o.corner}
        </div>
        <h3 class="mt-3 text-xl font-bold">${o.title}</h3><p class="mt-1 text-sm text-white/85">${o.sub}</p>
      </div>
      <div class="px-6 pb-6 flex-1 flex flex-col">${o.body}</div>
    </div>`;

  const agentRow = (name, caps) => `
    <div data-item class="rounded-lg border border-gray-200 mb-2.5">
      <button data-expand class="w-full flex items-center gap-3 px-4 py-3 text-left">
        <span class="h-9 w-9 rounded-md bg-gray-100 text-gray-500 flex items-center justify-center">${icon('chart', 'w-4 h-4')}</span>
        <span class="flex-1"><span class="block text-sm font-semibold text-gray-800">${name}</span><span class="inline-block mt-1 text-[11px] rounded bg-gray-100 px-1.5 text-gray-600">${caps} capabilities</span></span>
        ${icon('chevronDown', 'w-4 h-4 text-gray-400')}
      </button>
      <ul data-expandable class="hidden px-16 pb-3 text-sm text-gray-600 list-disc space-y-1">${['Finds and scores new leads', 'Drafts personalized outreach', 'Schedules follow-ups automatically', 'Logs activity to ClientHub', 'Weekly pipeline summary'].slice(0, Math.min(caps, 5)).map((c) => `<li>${c}</li>`).join('')}</ul>
    </div>`;

  const replaces = (items) => `<div class="mt-2 rounded-lg border border-emerald-300 bg-emerald-50/50 px-4 py-3"><p class="text-xs font-bold text-emerald-800 flex items-center gap-2">${icon('checkCircle', 'w-4 h-4 text-emerald-600')}WHAT IT REPLACES</p><ul class="mt-2 ml-9 space-y-1 text-sm text-gray-700 list-disc marker:text-emerald-500">${items.map((i) => `<li>${i}</li>`).join('')}</ul></div>`;
  const quote = (q) => `<div class="relative z-10 -mt-5 mb-4 rounded-lg bg-white shadow-md px-5 py-2.5 text-center text-sm italic text-gray-600">"${q}"</div>`;

  P['max-agents'] = {
    title: 'Max Agents',
    render() {
      return `
      ${U.segmented('agents', ['Max Agents', 'Legacy Agents'], 0, { square: true })}
      <div data-panel-of="agents" data-panel="0">
        <div class="text-center mt-10 font-inter">
          <span class="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/60 px-4 py-1.5 text-sm font-semibold text-gray-800">${icon('sparkles', 'w-4 h-4 text-indigo-400')}AI-Powered Workforce</span>
          <h1 class="mt-5 text-5xl font-extrabold tracking-tight text-gray-900">Meet your <span class="bg-gradient-to-r from-violet-600 to-indigo-500 bg-clip-text text-transparent">MAX Agents</span></h1>
          <p class="mt-4 text-lg text-gray-500 max-w-xl mx-auto">Purpose-built AI agents that handle every layer of your firm — from client communication to growth.</p>
        </div>
        <div class="mt-10 grid grid-cols-1 xl:grid-cols-2 gap-8 px-4 font-inter">
          ${agentCard({ bg: 'bg-neutral-600', badge: 'CORE', badgeIcon: 'bolt', title: 'MAX Labor – Core', sub: 'Moved to Automations',
            corner: '<span class="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-1 text-xs font-semibold"><span class="h-2 w-2 rounded-full border border-white"></span>Off</span>',
            body: `<div class="flex-1 flex flex-col items-center justify-center text-center py-10"><div class="flex items-center gap-3"><span class="h-12 w-12 rounded-lg border-2 border-dashed border-gray-300 text-gray-300 flex items-center justify-center">${icon('bolt', 'w-6 h-6')}</span><span class="w-16 border-t-2 border-dashed border-gray-300"></span><span class="h-14 w-14 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white flex items-center justify-center shadow-lg">${icon('robot', 'w-8 h-8')}</span></div>
              <p class="mt-6 text-sm text-gray-600 max-w-sm">Client Communications is now Draft replies, one of your MAX automations. If you had it turned on, your tone, response delay and instructions moved with it.</p></div>
              <a href="#/max" class="mt-auto w-full h-11 rounded-md border border-gray-300 flex items-center justify-center gap-2 text-gray-700">${icon('clock', 'w-4 h-4')}Open Draft replies</a>` })}
          ${agentCard({ bg: 'bg-gradient-to-br from-sky-500 to-sky-800', badge: 'PROSPECTING', badgeIcon: 'chart', title: 'Growth &amp; Prospecting', sub: 'Build pipeline and enforce follow-up discipline',
            corner: '<span class="text-2xl font-bold">Free</span>',
            body: `${quote('A business development coordinator who never forgets to follow up.')}<p class="text-sm font-semibold text-gray-800 flex items-center gap-2 mb-3">${icon('checkCircle', 'w-4 h-4 text-emerald-500')}1 Agent Included</p>${agentRow('Lead Intelligence &amp; Prospecting Agent', 5)}${replaces(['Manual lead tracking spreadsheets', 'Forgotten follow-ups and lost leads', 'Inconsistent outreach cadence'])}
              <button data-toast="Agent settings" class="mt-6 w-full h-11 rounded-md border border-gray-300 flex items-center justify-center gap-2 text-gray-700">${icon('cog', 'w-4 h-4')}Settings</button>` })}
          ${agentCard({ bg: 'bg-gradient-to-r from-orange-500 to-red-500', badge: 'COMING SOON', badgeIcon: 'clock', title: 'MAX Labor – Advanced', sub: 'Replace operational and workflow coordination', corner: '',
            body: `${quote('An operations manager that never drops a ball and never needs supervision.')}<p class="text-sm font-semibold text-gray-800 flex items-center gap-2 mb-3">${icon('checkCircle', 'w-4 h-4 text-emerald-500')}2 Agents Included</p>${agentRow('Workflow Orchestration Agent', 6)}${agentRow('Intake &amp; Binder Management Agent', 4)}${replaces(['A full admin / operations role', 'Manual task tracking', 'Chasing clients for documents'])}
              <button data-toast="We'll let you know when it launches" class="mt-6 w-full h-11 rounded-md bg-gray-100 text-gray-500">Notify me</button>` })}
          ${agentCard({ bg: 'bg-gradient-to-r from-teal-700 to-cyan-600', badge: 'COMING SOON', badgeIcon: 'clock', title: 'Advisory Intelligence', sub: 'Create advisory visibility and revenue expansion', corner: '',
            body: `${quote("A silent analyst constantly scanning for 'we should talk to this client now' moments.")}<p class="text-sm font-semibold text-gray-800 flex items-center gap-2 mb-3">${icon('checkCircle', 'w-4 h-4 text-emerald-500')}1 Agent Included</p>${agentRow('Advisory Opportunity Agent', 4)}
              <button data-toast="We'll let you know when it launches" class="mt-auto w-full h-11 rounded-md bg-gray-100 text-gray-500">Notify me</button>` })}
        </div>
      </div>
      <div data-panel-of="agents" data-panel="1" class="hidden mt-8 grid grid-cols-3 gap-5">
        ${['Client Communications', 'Lead Follow-up', 'Review Requests'].map((t) => `<div class="bg-white rounded-lg border border-gray-200 p-5"><div class="flex justify-between"><p class="font-semibold">${t}</p>${U.toggle(false)}</div><p class="mt-2 text-sm text-gray-500">Legacy agent. Replaced by MAX automations.</p></div>`).join('')}
      </div>`;
    },
  };

  P.playbooks = {
    title: 'Playbooks',
    render() {
      const cat = { Prospecting: 'bg-blue-50 text-blue-700', Retention: 'bg-blue-50 text-blue-700', Workflow: 'bg-blue-50 text-blue-700' };
      return `
      <div class="flex items-center gap-10 mb-5"><h1 class="text-2xl font-bold text-brand-orange">Playbooks</h1>${U.underlineTabs('pb', ['Playbooks', 'Templates'])}</div>
      <div class="flex items-center gap-6 mb-6 text-xl text-gray-800">
        <span class="inline-flex items-center gap-2"><span class="h-3.5 w-3.5 rounded-full bg-green-500"></span>Playbooks (32/204)</span>
        <span class="inline-flex items-center gap-2"><span class="h-3.5 w-3.5 rounded-full bg-gray-400"></span>Library (41)</span>
        <span class="inline-flex items-center gap-1.5 rounded-full bg-gray-700 text-white text-sm font-semibold px-3 py-1">${icon('checkCircle', 'w-4 h-4')}FREE TRIAL</span>
      </div>
      <div class="flex items-center justify-between mb-4">
        <label class="relative w-[426px]"><span class="absolute left-3.5 top-2.5 text-gray-500">${icon('search', 'w-5 h-5')}</span><input data-search="#pb-grid" placeholder="Search playbooks" class="w-full h-10 pl-11 rounded-md border border-gray-300 bg-white text-sm"/></label>
        <div class="flex items-center gap-6"><button class="text-primary-base inline-flex items-center gap-2" data-toast="Advanced filters">${icon('sliders', 'w-4 h-4')}Advanced Filters</button>
          <button ${U.modal('Create Playbook', [{ label: 'Playbook name', type: 'text' }, { label: 'Category', type: 'select', options: ['Prospecting', 'Retention', 'Workflow'] }, { label: 'Description', type: 'textarea' }])} class="inline-flex items-center gap-2 h-9 px-4 rounded bg-amber-600 hover:bg-amber-500 text-white">${icon('plus', 'w-4 h-4')}Create Playbook</button></div>
      </div>
      <div id="pb-grid" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        ${D.playbooks.map(([c, t, d, active, foot]) => `<div data-row class="bg-white rounded border border-gray-200 p-4 flex flex-col">
          <div class="flex justify-between"><span class="text-xs rounded-full px-2 py-1 ${cat[c]}">${c}</span><button data-star class="text-gray-300">${icon('star', 'w-6 h-6')}</button></div>
          <h3 class="mt-3 text-lg font-semibold text-gray-900 leading-snug">${esc(t)}</h3>
          <p class="mt-3 text-gray-600 line-clamp-3">${esc(d)}</p>
          <div class="mt-auto pt-4 border-t border-gray-200 mt-4 flex items-center justify-between">
            ${foot === 'delete' ? `<button data-remove-row class="text-red-600 inline-flex items-center gap-2">${icon('trash', 'w-5 h-5')}Delete</button>` : `<button data-toast="Returned to library" class="text-primary-base inline-flex items-center gap-2">${icon('undo', 'w-5 h-5')}Return to library</button>`}
            ${active === null ? '' : `<span class="inline-flex items-center gap-3 text-gray-800">Active ${U.toggle(active)}</span>`}
          </div>
        </div>`).join('')}
      </div>`;
    },
  };
})();
