(function () {
  const { ui: U, data: D } = window.CW;
  const { esc } = U;
  const P = window.CW.pages;

  P.workflow = {
    title: 'Workflow',
    render() {
      return `
      <div class="flex items-center gap-8 mb-6"><h1 class="text-2xl font-bold text-brand-orange">Workflow</h1>${U.underlineTabs('wf', ['Pipelines', 'To-Dos', 'Jobs', 'Requests'])}</div>
      <div data-panel-of="wf" data-panel="0">
        <div class="flex justify-end gap-4 mb-4">
          <label class="relative w-64"><span class="absolute left-3 top-2.5 text-gray-500">${icon('search', 'w-5 h-5')}</span><input data-search="#pipelines" placeholder="Search" class="w-full h-10 pl-10 rounded border border-gray-200 bg-white"/></label>
          <button ${U.modal('New Pipeline', [{ label: 'Pipeline name', type: 'text' }, { label: 'Recurrence', type: 'select', options: ['None', 'Monthly', 'Quarterly', 'Yearly'] }])} class="h-10 px-5 rounded bg-brand-orange text-white font-bold">New Pipeline</button>
        </div>
        <div class="bg-white rounded-lg shadow-sm overflow-hidden"><table class="min-w-full">
          ${U.th(['Name ' + icon('chevronDown', 'w-3 h-3 inline'), 'Active Jobs', 'Recurrence', ''])}
          <tbody id="pipelines">${D.pipelines.map(([n, j, r, b], i) => `<tr data-row class="${i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}">
            <td class="px-6 py-5 font-bold text-gray-900">${esc(n)}</td><td class="px-6">${j}</td><td class="px-6">${r}</td>
            <td class="px-6 text-right whitespace-nowrap text-gray-600">
              <button data-toast="${b} automations on this pipeline" class="relative text-amber-500 mx-1.5">${icon('boltO', 'w-6 h-6')}${b ? `<span class="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-primary-darker text-white text-[9px] flex items-center justify-center">${b}</span>` : ''}</button>
              <button data-toast="Opening board" class="mx-1.5">${icon('columns', 'w-5 h-5')}</button><button data-toast="Pipeline duplicated" class="mx-1.5">${icon('copy', 'w-5 h-5')}</button><button data-toast="Editing pipeline" class="mx-1.5">${icon('edit', 'w-5 h-5')}</button><button data-remove-row class="mx-1.5">${icon('trash', 'w-5 h-5')}</button>
            </td></tr>`).join('')}</tbody></table></div>
      </div>
      ${['To-Dos', 'Jobs', 'Requests'].map((t, i) => `<div data-panel-of="wf" data-panel="${i + 1}" class="hidden bg-white rounded-lg shadow-sm p-10 text-center text-gray-500">${U.emptyState('No ' + t.toLowerCase() + ' match your filters')}</div>`).join('')}`;
    },
  };

  function chart() {
    const W = 700, H = 200, L = 40, B = 180;
    const ys = Array.from({ length: 11 }, (_, i) => i / 10);
    const xs = ['Dec/10', 'Dec/11', 'Dec/12', 'Dec/13', 'Dec/14', 'Dec/15', 'Dec/16', 'Dec/17'];
    const step = (W - L - 20) / (xs.length - 1);
    return `<svg viewBox="0 0 ${W} ${H + 24}" class="w-full">
      ${ys.map((v) => { const y = B - v * 170; return `<line x1="${L}" x2="${W - 10}" y1="${y}" y2="${y}" stroke="#eee"/><text x="${L - 6}" y="${y + 4}" text-anchor="end" font-size="11" fill="#666">$${v.toFixed(2)}</text>`; }).join('')}
      ${xs.map((x, i) => `<text x="${L + i * step}" y="${B + 20}" text-anchor="middle" font-size="11" fill="#666">${x}</text><circle cx="${L + i * step}" cy="${B}" r="2.5" fill="#21226f"/>`).join('')}
      <line x1="${L}" x2="${L + 7 * step}" y1="${B}" y2="${B}" stroke="#21226f" stroke-width="3"/>
    </svg>`;
  }

  P.payments = {
    title: 'Payments',
    render(embedded) {
      const table = `
        <div class="flex justify-end gap-3 mb-4">${U.searchPill('Search', '#invoices', 'w-64')}${U.selectPill('Status:', 'All', ['All', 'Pending', 'Paid', 'Overdue'], 'w-80')}<button class="h-10 w-11 rounded-md border border-gray-200 bg-white flex items-center justify-center">${icon('filter', 'w-5 h-5')}</button></div>
        <div class="bg-white rounded-lg border border-gray-100 overflow-hidden"><table class="min-w-full text-sm">
          ${U.th(['Name', 'Email', 'Billing', 'Payment Amount', 'Status', '', '', ''])}
          <tbody id="invoices">${D.invoices.map(([n, e, b, a, s], i) => `<tr data-row class="${i % 2 ? 'bg-gray-50' : 'bg-white'}"><td class="px-6 py-5 font-bold text-gray-900">${esc(n)}</td><td class="px-6 text-gray-600">${esc(e)}</td><td class="px-6 text-gray-700">${b}</td><td class="px-6 text-gray-700">${a}</td>
            <td class="px-6"><span class="rounded-full px-2.5 py-1 text-xs ${s === 'Paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-yellow-100 text-yellow-700'}">${s}</span></td>
            <td class="px-4"><button data-toast="Invoice ${b}" class="text-blue-600">Details</button></td><td class="px-2"><button data-toast="Reminder emailed (prototype)">${icon('mail', 'w-5 h-5 text-gray-700')}</button></td><td class="px-4"><button data-remove-row class="text-red-500">${icon('xCircle', 'w-5 h-5')}</button></td></tr>`).join('')}</tbody></table></div>`;
      if (embedded) return `<h1 class="text-3xl font-bold font-inter mb-6">Payments</h1>${table}`;
      return `
      <div class="flex items-center gap-8 mb-5"><h1 class="text-2xl font-bold text-brand-orange">Payments</h1>${U.underlineTabs('pay', ['Invoices', 'Paid Services', 'Settings', 'Time Tracking'])}</div>
      <div data-panel-of="pay" data-panel="0">
        <div class="flex justify-end gap-3 mb-10">
          <button ${U.modal('Create Invoice', [{ label: 'Client', type: 'text' }, { label: 'Service', type: 'text' }, { label: 'Amount ($)', type: 'number' }, { label: 'Due date', type: 'date' }])} class="inline-flex items-center gap-2 h-9 px-4 rounded bg-royal text-white text-sm">${icon('card', 'w-4 h-4')}Create Invoice</button>
          <button data-toast="Payment link copied (prototype)" class="inline-flex items-center gap-2 h-9 px-4 rounded bg-white text-sm text-gray-800">${icon('link', 'w-4 h-4')}Direct Payment Link</button>
        </div>
        <div class="grid grid-cols-12 gap-7 mb-10">
          <div class="col-span-12 xl:col-span-8 bg-white rounded-md shadow-sm p-4">
            <div class="flex justify-between items-center"><h2 class="font-semibold text-gray-900">Payments Amount</h2>${U.selectPill('', 'Date: Last 7 days', ['Date: Last 7 days', 'Date: Last 30 days', 'Date: This year'], 'w-44')}</div>
            <div class="flex justify-center gap-3 text-xs text-gray-600 mt-1"><span class="inline-flex items-center gap-1.5"><i class="w-10 h-3.5 bg-primary-darker"></i>Total incomes</span><span class="inline-flex items-center gap-1.5"><i class="w-10 h-3.5 bg-brand-orange"></i>Last year</span></div>
            ${chart()}
          </div>
          <div class="col-span-12 xl:col-span-4 bg-white rounded-md shadow-sm p-4"><h2 class="font-semibold text-gray-900">Proposals</h2>${U.emptyState('No Data Found')}</div>
        </div>
        ${table}
      </div>
      <div data-panel-of="pay" data-panel="1" class="hidden grid grid-cols-3 gap-5">${[['Individual Return (1040)', '$450'], ['Business Return (1120-S)', '$1,200'], ['Monthly Bookkeeping', '$325/mo']].map(([n, p]) => `<div class="bg-white rounded-md shadow-sm p-5"><p class="font-semibold">${n}</p><p class="text-2xl font-bold mt-2">${p}</p><button data-toast="Editing service" class="mt-4 text-sm text-primary-base">Edit</button></div>`).join('')}</div>
      <div data-panel-of="pay" data-panel="2" class="hidden bg-white rounded-md shadow-sm divide-y divide-gray-100 max-w-3xl">${['Accept credit cards', 'Accept ACH bank transfers', 'Pass card fees to clients', 'Send automatic payment reminders'].map((t, i) => `<div class="flex items-center justify-between px-6 py-4"><span>${t}</span>${U.toggle(i !== 2)}</div>`).join('')}</div>
      <div data-panel-of="pay" data-panel="3" class="hidden bg-white rounded-md shadow-sm p-8 text-center"><p class="text-5xl font-mono">00:00:00</p><button data-timer class="mt-6 h-10 px-6 rounded bg-royal text-white">Start timer</button></div>`;
    },
  };

  P.forms = {
    title: 'Forms',
    render(embedded) {
      const table = `
        <div class="flex justify-end gap-3 mb-3">${U.searchPill('Search', '#form-rows', 'w-72', 'rounded-md')}${U.selectPill('Type:', 'All', ['All', 'Intake Forms', 'Proposals', 'E-Sign'], 'w-72')}<button data-toast="Filters" class="inline-flex items-center gap-2 h-10 px-4 rounded-md border border-gray-200 bg-white text-gray-600">${icon('filter', 'w-5 h-5')}Filter</button></div>
        <div class="bg-white rounded-lg shadow-sm overflow-x-auto"><table class="min-w-full">
          ${U.th(['Client', 'Email', 'Document', 'Type', 'Sent At', 'Status'])}
          <tbody id="form-rows">${D.formsSent.map(([n, e], i) => `<tr data-row class="${i % 2 ? 'bg-gray-50' : 'bg-white'}"><td class="px-6 py-4 font-bold text-gray-900">${esc(n)}</td><td class="px-6 text-gray-600">${esc(e)}</td><td class="px-6 text-gray-600">Intake Form - ${esc(n)}</td><td class="px-6 text-gray-600">Intake Forms</td><td class="px-6 text-gray-600 whitespace-nowrap">Dec 1, 2026</td>
            <td class="px-6 whitespace-nowrap"><span class="rounded-full border border-emerald-300 text-emerald-700 text-xs px-2 py-0.5 mr-3">${i % 3 === 0 ? 'Completed' : 'Sent'}</span>
              <span class="relative inline-block"><button data-menu="fm-${i}" class="text-gray-800 align-middle">${icon('dots', 'w-6 h-6')}</button>
              <span id="fm-${i}" data-menu-panel class="hidden absolute right-0 z-20 mt-1 w-40 bg-white border border-gray-200 rounded-md shadow-lg py-1 text-sm text-left">${['View', 'Resend', 'Download'].map((a) => `<button data-toast="${a} (prototype)" class="block w-full text-left px-3 py-1.5 hover:bg-gray-50">${a}</button>`).join('')}<button data-remove-row class="block w-full text-left px-3 py-1.5 text-red-600 hover:bg-gray-50">Delete</button></span></span></td></tr>`).join('')}</tbody></table></div>`;
      if (embedded) return `<h1 class="text-3xl font-bold font-inter mb-4">Forms</h1>${table}`;
      return `<div class="flex items-center gap-8 mb-8"><h1 class="text-2xl font-bold text-brand-orange">Forms</h1>${U.underlineTabs('forms', ['Overview', 'Proposals', 'Intake Forms', 'E-Sign'])}</div>
        <div data-panel-of="forms" data-panel="0">${table}</div>
        ${['Proposals', 'Intake Forms', 'E-Sign'].map((t, i) => `<div data-panel-of="forms" data-panel="${i + 1}" class="hidden"><div class="flex justify-end mb-4">${U.btnOrange('New ' + t.replace(/s$/, ''), U.modal('New ' + t.replace(/s$/, ''), [{ label: 'Title', type: 'text' }, { label: 'Client', type: 'text' }]), true)}</div><div class="bg-white rounded-lg shadow-sm">${U.emptyState('No ' + t.toLowerCase() + ' yet')}</div></div>`).join('')}`;
    },
  };

  function miniCalendar(y, m) {
    const first = new Date(y, m, 1), start = new Date(y, m, 1 - first.getDay());
    const today = new Date(); const t0 = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const end = new Date(t0); end.setMonth(end.getMonth() + 1);
    const cells = [];
    for (let i = 0; i < 42; i++) {
      const d = new Date(start); d.setDate(start.getDate() + i);
      if (i >= 35 && d.getMonth() !== m) break;
      const isToday = +d === +t0, inRange = d > t0 && d <= end, out = d.getMonth() !== m;
      cells.push(`<button data-toast="${d.toDateString()}" class="h-11 border-b border-r border-gray-200 text-sm ${isToday ? 'bg-blue-700 text-white font-semibold rounded-sm' : inRange ? 'bg-blue-100 text-gray-700' : out ? 'bg-gray-100 text-gray-500' : 'bg-white text-gray-700'}">${d.getDate()}</button>`);
    }
    return `<div class="flex items-center justify-end gap-3 mb-4"><h3 class="font-semibold text-gray-900 text-lg">${first.toLocaleString('en-US', { month: 'long' })} ${y}</h3><button data-cal-nav="-1" class="text-gray-500">${icon('chevronLeft', 'w-4 h-4')}</button><button data-cal-nav="1" class="text-gray-500">${icon('chevronRight', 'w-4 h-4')}</button></div>
      <div class="grid grid-cols-7 text-center text-xs text-gray-500 mb-2">${'SMTWTFS'.split('').map((d) => `<span>${d}</span>`).join('')}</div>
      <div class="grid grid-cols-7 border-l border-t border-gray-200 rounded overflow-hidden">${cells.join('')}</div>`;
  }
  P.calendar = {
    title: 'Calendar',
    miniCalendar,
    render() {
      const now = new Date(); const to = new Date(now); to.setMonth(to.getMonth() + 1);
      const fmt = (d) => d.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      return `<h1 class="text-2xl font-bold text-brand-orange mb-5">Calendars</h1>
        <div class="bg-white rounded-lg border border-gray-200 overflow-hidden mb-5">
          <div class="bg-blue-50 px-4 py-2.5 text-sm text-primary-dark flex items-center gap-2 font-inter">${icon('info', 'w-4 h-4')}Filter your events by calendar using the dropdown below</div>
          <div class="p-4"><select class="w-[456px] h-9 rounded border border-gray-300 px-3 text-sm text-gray-500"><option>All Calendars</option><option>Tax Appointments</option><option>Discovery Calls</option></select></div>
        </div>
        <div class="bg-white rounded-lg border border-gray-200">
          ${U.cardTabs('cal', ['Appointments', 'Settings'], 0, 1)}
          <div data-panel-of="cal" data-panel="0" class="grid grid-cols-12 gap-6 p-4">
            <div class="col-span-12 xl:col-span-7 font-inter">
              <div class="flex items-center gap-4"><label class="relative w-[436px]"><span class="absolute left-3 top-2.5 text-gray-500">${icon('search', 'w-5 h-5')}</span><input placeholder="Search appointments..." class="w-full h-10 pl-10 rounded border border-gray-300 text-sm"/></label><span class="text-gray-400">${icon('filter', 'w-5 h-5')}</span></div>
              <div class="flex gap-4 mt-4">${U.btnNavy('New Calendar', U.modal('New Calendar', [{ label: 'Calendar name', type: 'text' }, { label: 'Duration (min)', type: 'number' }]), 'calendar')}${U.btnNavy('New Appointment', U.modal('New Appointment', [{ label: 'Client', type: 'text' }, { label: 'Date', type: 'date' }, { label: 'Time', type: 'time' }]))}</div>
              <div class="flex gap-2 mt-4"><span data-dismissible class="inline-flex items-center gap-1 rounded-full border border-gray-400 px-2 py-0.5 text-xs text-gray-700"><button data-dismiss>×</button>With status: Confirmed, Unconfirmed</span><span data-dismissible class="inline-flex items-center gap-1 rounded-full border border-red-400 px-2 py-0.5 text-xs text-red-600"><button data-dismiss>×</button>Clear filters</span></div>
              <p class="mt-4 text-sm font-semibold text-gray-700">From ${fmt(now)} to ${fmt(to)}</p>
              ${U.emptyState('No appointments found')}
            </div>
            <div class="col-span-12 xl:col-span-5"><div id="mini-cal" data-y="${now.getFullYear()}" data-m="${now.getMonth()}" class="border border-gray-200 rounded-lg p-4">${miniCalendar(now.getFullYear(), now.getMonth())}</div></div>
          </div>
          <div data-panel-of="cal" data-panel="1" class="hidden p-6 text-gray-500">Calendar settings</div>
        </div>`;
    },
  };
})();
