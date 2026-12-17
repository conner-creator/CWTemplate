(function () {
  const { ui: U, data: D } = window.CW;
  const { esc } = U;
  const P = window.CW.pages;

  const TABS = [
    ['activity', 'Activity Feed', 'dashboard'], ['prospects', 'Active Prospects', 'sparkles'], ['clients', 'Clients', 'users'],
    ['files', 'Files', 'folder'], ['tasks', 'Tasks', 'checkSquare'], ['forms', 'Forms', 'forms'],
    ['inbox', 'Inbox', 'inbox'], ['payments', 'Payments', 'card'], ['settings', 'Settings', 'cog'],
  ];

  const hubTitle = (t, s, right = '') => `<div class="flex items-start justify-between mb-6"><div><h1 class="text-3xl font-bold text-black font-inter">${t}</h1><p class="text-gray-500 mt-0.5">${s}</p></div><div class="flex items-center gap-2">${right}</div></div>`;
  const search = (ph, target, w = 'w-64') => `<label class="relative ${w}"><span class="absolute left-3 top-2.5 text-gray-500">${icon('search', 'w-4 h-4')}</span><input data-search="${target}" placeholder="${ph}" class="w-full h-10 pl-10 pr-3 rounded-md border border-gray-200 bg-white text-sm"/></label>`;
  const advFilters = `<button data-toast="Advanced filters" class="inline-flex items-center gap-2 h-10 px-4 rounded-md bg-white border border-gray-100 text-sm font-medium text-gray-800">${icon('sliders', 'w-5 h-5')}Advanced Filters</button>`;

  const sub = {
    activity() {
      const chips = [['All', '', ''], ['Proposals', 'doc', 'text-purple-500'], ['Forms', 'checkCircle', 'text-green-500'], ['Invoices', 'dollar', 'text-amber-500'], ['Tasks', 'checkSquare', 'text-gray-500'], ['Messages', 'chat', 'text-blue-500'], ['Tax Returns', 'doc', 'text-amber-500'], ['Max Agents', 'sparkles', 'text-indigo-500']];
      return `<div class="grid grid-cols-12 gap-6">
        <div class="col-span-12 xl:col-span-8">
          <div class="flex items-start justify-between mb-5"><div><h1 class="text-3xl font-bold text-black font-inter">Activity Feed</h1><p class="text-gray-500">Your unified activity feed and what's next</p></div>
            <div class="flex gap-2"><select class="h-10 w-52 rounded-md border border-gray-200 px-3 text-sm"><option>Select a client</option>${D.clients.map((c) => `<option>${esc(c.name)}</option>`).join('')}</select><select class="h-10 w-40 rounded-md border border-gray-200 px-3 text-sm"><option>Last 7 Days</option><option>Last 30 Days</option><option>This Year</option></select></div></div>
          <div class="flex flex-wrap gap-2 mb-5" data-tabs="feed" data-on="bg-gray-900 text-white border-gray-900" data-off="bg-white text-gray-700 border-gray-200">
            ${chips.map(([l, ic, c], i) => `<button data-tab="${i}" class="inline-flex items-center gap-2 h-9 px-4 rounded-full border text-sm ${i === 0 ? 'bg-gray-900 text-white border-gray-900' : 'bg-white text-gray-700 border-gray-200'}">${ic ? `<span class="${c}">${icon(ic, 'w-4 h-4')}</span>` : ''}${l}</button>`).join('')}
          </div>
          <div class="bg-white rounded-md border border-gray-200 divide-y divide-gray-100">
            ${[['Bianca Moreno', 'signed the engagement letter', '2h ago', 'pen'], ['Caleb Nguyen', 'uploaded f1099msc.pdf', 'Yesterday', 'upload'], ['MAX', 'drafted a reply to Felix Grant', 'Mon', 'sparkles'], ['Dana Whitaker', 'paid invoice ZX7P0QRT ($325.00)', 'Mon', 'dollar']].map(([w, t, d, ic]) => `<div class="flex items-center gap-3 px-4 py-3 text-sm"><span class="h-8 w-8 rounded-full bg-primary-lightest text-primary-base flex items-center justify-center">${icon(ic, 'w-4 h-4')}</span><p class="flex-1"><b>${w}</b> ${t}</p><span class="text-xs text-gray-400">${d}</span></div>`).join('')}
          </div>
        </div>
        <div class="col-span-12 xl:col-span-4"><div class="bg-white rounded-md border border-gray-200 p-4">
          <div class="flex justify-between items-center mb-3"><h2 class="text-lg font-semibold flex items-center gap-2"><span class="text-indigo-600">${icon('sparkles', 'w-5 h-5')}</span>What's Next</h2><span class="text-gray-400">${icon('filter', 'w-5 h-5')}</span></div>
          <div class="rounded-md border border-gray-200">${U.emptyState('No upcoming tasks')}</div>
        </div></div>
      </div>`;
    },

    prospects() {
      return `${hubTitle('Active Prospects', 'Prospects MAX is currently working in your pipeline', '<span class="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm"><span class="h-2 w-2 rounded-full bg-amber-400"></span><b>1331/2473</b><span class="text-gray-500">Active Prospects</span></span>')}
        <div class="bg-white rounded-lg border border-gray-200 overflow-hidden"><table class="min-w-full text-sm">
          ${U.th(['Prospect', 'Company', 'Status', 'MAX Match', 'Actions'], 'text-sm text-gray-600 font-medium')}
          <tbody>${D.prospects.map(([n, co]) => `<tr data-row class="border-t border-gray-100"><td class="px-6 py-3"><div class="flex items-center gap-3">${U.avatar(n, 'gray', 'h-8 w-8 text-[10px]')}<div><p class="text-gray-900">${esc(n)}</p><p class="text-xs text-gray-400">Excellent fit — matches all ICP criteria: revenue range, industry and location.</p></div></div></td>
            <td class="px-6 text-gray-700">${esc(co)}</td><td class="px-6"><span class="rounded-md bg-emerald-50 text-emerald-700 px-2 py-1 text-xs">Active</span></td>
            <td class="px-6"><span class="inline-flex items-center gap-1.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 px-2 py-1 text-xs font-semibold">${icon('sparkles', 'w-3 h-3')}High</span></td>
            <td class="px-6 whitespace-nowrap"><button data-toast="Opening ${esc(n)}" class="mr-3">${icon('eye', 'w-5 h-5')}</button><button data-remove-row>${icon('trash', 'w-5 h-5')}</button></td></tr>`).join('')}</tbody></table></div>`;
    },

    clients() {
      return `${hubTitle('Clients', 'Manage your client relationships',
          U.btnNavy('Add Client', U.modal('Add Client', [{ label: 'First name', type: 'text' }, { label: 'Last name', type: 'text' }, { label: 'Email', type: 'email' }, { label: 'Phone', type: 'text' }])) +
          U.btnOutline('Message Clients', U.modal('Message Clients', [{ label: 'To', type: 'text' }, { label: 'Message', type: 'textarea' }], 'Send'), 'chatBubble') +
          `<button class="h-9 w-9 rounded-md bg-white border border-gray-100 flex items-center justify-center">${icon('dotsV', 'w-5 h-5')}</button>`)}
        <div class="flex items-center justify-between mb-4">${U.segmented('clients-docs', ['Clients', 'Documents'], 0, { square: true })}<div class="flex gap-3">${search('Search Clients...', '#client-rows', 'w-64')}${advFilters}</div></div>
        <div data-panel-of="clients-docs" data-panel="0" class="bg-white rounded-lg border border-gray-200 overflow-x-auto"><table class="min-w-full text-sm">
          <thead><tr class="text-left text-gray-700"><th class="pl-5 py-4 w-10"><input type="checkbox" data-select-all="#client-rows" class="rounded border-gray-300"/></th><th class="w-8"></th><th class="px-3 font-medium">Client ${icon('chevronDown', 'w-3 h-3 inline text-gray-400')}</th><th class="px-3 font-medium">Contact</th><th class="px-3 font-medium">Tags</th><th class="px-3 font-medium">Assigned Staff</th><th class="px-3 font-medium">Status</th><th class="px-3 font-medium">Actions</th></tr></thead>
          <tbody id="client-rows">${D.clients.map((c) => `<tr data-row class="border-t border-gray-100 hover:bg-gray-50">
            <td class="pl-5 py-4"><input type="checkbox" class="rounded border-gray-300"/></td>
            <td><button data-star class="${c.star ? 'text-amber-400' : 'text-gray-300'}">${icon(c.star ? 'starSolid' : 'star', 'w-5 h-5')}</button></td>
            <td class="px-3"><div class="flex items-center gap-3">${U.avatar(c.name, 'gray')}<span class="text-gray-900 font-medium">${esc(c.name)}</span></div></td>
            <td class="px-3 text-gray-700"><p class="flex items-center gap-2">${icon('mail', 'w-3.5 h-3.5 text-gray-400')}${esc(c.email)}</p><p class="flex items-center gap-2 text-gray-500 mt-0.5">${icon('phone', 'w-3.5 h-3.5 text-gray-400')}${c.phone}</p></td>
            <td class="px-3"><div class="flex gap-1.5">${c.tags.map(([t, col]) => U.tag(t, col)).join('')}</div></td>
            <td class="px-3 text-gray-800">${esc(c.staff)}</td>
            <td class="px-3"><span class="rounded-full ${c.status === 'active' ? 'bg-primary-darker text-white' : c.status === 'pending' ? 'bg-amber-100 text-amber-700' : 'bg-gray-200 text-gray-600'} text-xs font-semibold px-2.5 py-1">${c.status}</span></td>
            <td class="px-3 whitespace-nowrap text-gray-700">${['bell', 'mail', 'user', 'doc'].map((a) => c.actions.includes(a) ? `<button class="mx-1" data-toast="${a === 'mail' ? 'Invite sent' : a === 'bell' ? 'Reminder set' : a === 'user' ? 'Opening client profile' : 'Opening documents'}">${icon(a, 'w-5 h-5')}</button>` : '<span class="inline-block w-7"></span>').join('')}</td>
          </tr>`).join('')}</tbody></table></div>
        <div data-panel-of="clients-docs" data-panel="1" class="hidden">${sub.files(true)}</div>`;
    },

    files(embedded) {
      const summary = { view: `<span class="text-primary-base inline-flex items-center gap-1">${icon('doc', 'w-3.5 h-3.5')}View summary</span>`, na: `<span class="text-gray-500 inline-flex items-center gap-1">${icon('info', 'w-3.5 h-3.5')}Unavailable</span>`, none: `<span class="text-gray-400 inline-flex items-center gap-1">${icon('xCircle', 'w-3.5 h-3.5')}Not supported</span>` };
      return `${embedded ? '' : hubTitle('Files', 'View all client documents and files')}
        <div class="flex items-center justify-end gap-3 mb-2">${search('Search files...', '#file-rows', 'w-64')}<span class="text-gray-500">${icon('filter', 'w-5 h-5')}</span>${advFilters}${U.viewToggle('files')}</div>
        <p class="text-right text-xs text-gray-600 mb-3">Show full names</p>
        <div class="bg-white rounded-lg border border-gray-200 overflow-x-auto"><table class="min-w-full text-sm">
          ${U.th(['Name', 'Client', 'Owner', 'Uploaded at', 'Tags', 'Summary'], 'text-sm text-gray-600 font-medium')}
          <tbody id="file-rows">${D.files.map(([n, c, o, d, s]) => `<tr data-row class="border-t border-gray-100"><td class="px-6 py-4"><div class="flex items-center gap-3"><span class="h-9 w-9 rounded-md bg-primary-lightest border border-primary-lighter text-primary-base flex items-center justify-center">${icon('doc', 'w-4 h-4')}</span>${esc(n)}</div></td>
            <td class="px-6 text-gray-700"><span class="inline-flex items-center gap-1.5">${icon('user', 'w-3.5 h-3.5 text-gray-400')}${esc(c)}</span></td><td class="px-6"><span class="inline-flex items-center gap-2">${U.avatar(o, 'navy', 'h-6 w-6 text-[9px]')}${esc(o)}</span></td>
            <td class="px-6 text-gray-600">${d}</td><td class="px-6 text-xs text-gray-500"><button data-toast="Tag manager" class="inline-flex items-center gap-1">${icon('tag', 'w-3 h-3')}Manage Tags</button></td><td class="px-6 text-xs">${summary[s]}</td></tr>`).join('')}</tbody></table></div>`;
    },

    tasks() {
      return `${U.segmented('jobs', ['Jobs', 'To-Dos'], 0, { square: true })}
        <div class="mt-6">${hubTitle('Jobs', 'Manage your workflow and track progress')}</div>
        <div class="grid grid-cols-3 gap-4 mb-5">${[['Low Priority', 0], ['Medium Priority', 3], ['High Priority', 0]].map(([l, v]) => `<div class="bg-white rounded-lg border border-gray-200 px-6 py-6"><p class="text-gray-600 text-sm">${l}</p><p class="text-2xl font-bold mt-1">${v}</p></div>`).join('')}</div>
        <div class="flex justify-end gap-3 mb-5">${search('Search Jobs...', '#job-rows', 'w-72')}${advFilters}</div>
        <div class="bg-white rounded-lg border border-gray-200 overflow-x-auto"><table class="min-w-full text-sm">
          ${U.th(['', 'To-Do Name', 'Currently At', 'Pipeline', 'Client', 'Due Date'])}
          <tbody id="job-rows">${D.jobs.map(([n, at, p, c, d]) => `<tr data-row class="border-t border-gray-100"><td class="pl-5 py-5"><input type="checkbox" class="rounded border-gray-300"/></td><td class="px-6">${esc(n)}</td><td class="px-6">${esc(at)}</td><td class="px-6 whitespace-nowrap">${esc(p)}</td><td class="px-6"><span class="inline-flex items-center gap-2">${U.avatar(c, 'lav', 'h-7 w-7 text-[10px]')}${esc(c)}</span></td><td class="px-6 whitespace-nowrap"><span class="inline-flex items-center gap-2">${icon('calendar', 'w-4 h-4 text-gray-400')}${d}</span></td></tr>`).join('')}</tbody></table></div>`;
    },

    forms() { return P.forms.render(true); },

    inbox() {
      return `<div class="flex -m-6 h-[calc(100vh-112px)]">
        <div class="w-[300px] shrink-0 bg-white border-r border-gray-200 flex flex-col">
          <div class="p-4 space-y-4">
            <div class="flex justify-between items-center"><h1 class="text-xl font-bold">Inbox</h1><button class="text-xs border border-gray-300 rounded-full px-3 py-1">Select</button></div>
            <label class="relative block"><span class="absolute left-3 top-2.5 text-gray-500">${icon('search', 'w-5 h-5')}</span><input data-search="#thread-list" placeholder="Search" class="w-full h-10 pl-10 rounded-md border border-gray-300 text-sm"/></label>
            <div class="flex gap-2" data-tabs="inbox-filter" data-on="bg-primary-darker text-white border-primary-darker" data-off="bg-white text-gray-600 border-gray-300">
              ${[['Active', 'inbox'], ['Archived', 'archive'], ['Unread', 'mail']].map(([l, ic], i) => `<button data-tab="${i}" class="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium ${i === 0 ? 'bg-primary-darker text-white border-primary-darker' : 'bg-white text-gray-600 border-gray-300'}">${icon(ic, 'w-3.5 h-3.5')}${l}</button>`).join('')}
            </div>
          </div>
          <div id="thread-list" class="flex-1 overflow-y-auto scrollbar-v2 border-t border-gray-100">
            ${D.messages.map((m, i) => `<button data-row data-open-thread="${i}" class="w-full text-left flex gap-3 px-4 py-4 border-b border-gray-100 hover:bg-gray-50">${U.avatar(m.name, 'gray', 'h-10 w-10 text-sm')}
              <div class="flex-1 min-w-0"><div class="flex justify-between"><p class="${m.unread ? 'font-bold text-primary-darker' : 'text-gray-900'}">${esc(m.name)}</p><span class="text-xs text-gray-500">${m.time}</span></div>
              <p class="text-sm truncate ${m.unread ? 'font-semibold text-primary-darker' : 'text-gray-500'}">${m.you ? '<b>You:</b> ' : ''}${esc(m.text)}</p>${m.unread ? '<span data-unread class="float-right mt-1 h-3 w-3 rounded-full bg-blue-700"></span>' : ''}</div></button>`).join('')}
          </div>
        </div>
        <div id="thread-view" class="flex-1 flex items-center justify-center text-gray-500">Select a conversation to view messages</div>
      </div>`;
    },

    payments() { return P.payments.render(true); },

    settings() {
      return `${hubTitle('Settings', 'Client portal preferences')}
        <div class="bg-white rounded-lg border border-gray-200 divide-y divide-gray-100 max-w-3xl">
          ${['Allow clients to upload documents', 'Send email when a client uploads a file', 'Show invoices in client portal', 'Allow clients to message staff', 'Require two-factor authentication for clients'].map((t, i) => `<div class="flex items-center justify-between px-6 py-4"><span class="text-sm text-gray-800">${t}</span>${U.toggle(i !== 4)}</div>`).join('')}
        </div>`;
    },
  };

  P.clienthub = {
    title: 'ClientHub',
    flush: true,
    render(subId = 'activity') {
      const current = sub[subId] ? subId : 'activity';
      return `<div class="sticky top-0 z-10 bg-white border-b border-gray-200 h-12 flex items-center gap-1 px-4 font-inter">
          ${TABS.map(([id, l, ic]) => `<span class="text-gray-400 cursor-grab">${icon('grip', 'w-3 h-3')}</span><a href="#/clienthub/${id}" class="inline-flex items-center gap-2 h-9 px-3 rounded-md text-[15px] ${id === current ? 'bg-gray-100 text-gray-800' : 'text-gray-600 hover:bg-gray-50'}">${icon(ic, 'w-4 h-4')}${l}</a>`).join('')}
        </div>
        <div class="p-6">${sub[current]()}</div>`;
    },
  };
})();
