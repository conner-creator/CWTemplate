(function () {
  const { ui: U, data: D } = window.CW;
  const { esc } = U;
  const P = window.CW.pages;

  P.leads = {
    title: 'Leads',
    render() {
      return `
      <div class="flex items-center justify-between mb-4"><h1 class="text-2xl font-bold text-brand-orange">Leads</h1>
        <div class="flex gap-3">${U.btnNavy('New Lead', U.modal('New Lead', [{ label: 'First name', type: 'text' }, { label: 'Last name', type: 'text' }, { label: 'Email', type: 'email' }, { label: 'Phone', type: 'text' }]))}<button class="h-9 w-11 rounded-md border border-gray-200 bg-white flex items-center justify-center">${icon('dotsV', 'w-5 h-5')}</button></div></div>
      <div class="flex items-center gap-3 mb-5">${U.segmented('leads', ['Active', 'Archived'], 0, { wide: false })}<span class="flex-1"></span>${U.searchPill('Search', '#lead-rows', 'w-72')}${U.selectPill('Source:', '', ['Prospecting Agent', 'Website form', 'Import'], 'w-72')}${U.selectPill('Grade:', 'All', ['All', 'A', 'B', 'C'], 'w-72')}</div>
      <div class="bg-white rounded-lg shadow-sm overflow-x-auto">
        <div class="px-8 py-5"><label class="inline-flex items-center gap-3 text-xs uppercase tracking-wide text-gray-500"><input type="checkbox" data-select-all="#lead-rows" class="rounded border-gray-300"/>Select all</label></div>
        <table class="min-w-full">
          <thead class="bg-gray-50"><tr class="text-left text-xs uppercase tracking-wide text-gray-500">${['', 'First Name', 'Last Name', 'Phone Number', 'Email', 'Source', 'Form Identifier'].map((h) => `<th class="px-4 py-4 font-medium">${h}</th>`).join('')}</tr></thead>
          <tbody id="lead-rows">${D.leads.map(([f, l, p, e], i) => `<tr data-row class="${i % 2 ? 'bg-gray-50' : 'bg-white'}"><td class="pl-8 py-4 w-12"><input type="checkbox" class="rounded border-gray-300"/></td><td class="px-4 font-bold">${f}</td><td class="px-4 font-bold">${l}</td><td class="px-4 whitespace-nowrap">${p}</td><td class="px-4">${e}</td><td class="px-4 whitespace-nowrap">Prospecting Agent</td><td class="px-4 whitespace-nowrap">Created from campaign</td></tr>`).join('')}</tbody>
        </table>
      </div>`;
    },
  };

  const imgCard = (t, g, h = 'h-[242px]') => `<button data-row data-toast="Opening ${esc(t)}" class="text-left group">
    <div class="${h} rounded-md bg-gradient-to-br ${g} relative overflow-hidden group-hover:shadow-lg transition-shadow">
      <svg class="absolute inset-0 w-full h-full opacity-25" viewBox="0 0 100 100" preserveAspectRatio="none"><circle cx="78" cy="30" r="22" fill="white"/><path d="M0 80 Q30 55 60 75 T100 65 V100 H0Z" fill="white"/></svg>
    </div><p class="mt-2 text-sm text-gray-800">${esc(t)}</p></button>`;

  P.campaigns = {
    title: 'Campaigns',
    render() {
      return `
      <div class="flex items-center gap-8 mb-3"><h1 class="text-2xl font-bold text-brand-orange">Campaigns</h1>${U.underlineTabs('camp', ['Client Campaigns', 'Lead Campaigns'], 0, 'text-base')}</div>
      <div class="flex justify-end mb-2">${U.btnOrange('New Client Campaign', U.modal('New Client Campaign', [{ label: 'Campaign name', type: 'text' }, { label: 'Audience', type: 'select', options: ['All clients', 'Business owners', 'Individuals'] }, { label: 'Send date', type: 'date' }]))}</div>
      <div data-dismissible class="rounded-lg bg-gray-100 border border-gray-200 px-8 py-5 mb-6">
        <div class="flex items-center justify-between mb-3"><h2 class="text-lg font-semibold text-gray-900">Explore Templates</h2><div class="flex items-center gap-4"><button data-toast="All templates" class="text-brand-orange font-bold text-lg">View All</button><span class="h-5 w-px bg-gray-300"></span><button data-dismiss class="text-gray-400">${icon('x', 'w-5 h-5')}</button></div></div>
        <div class="grid grid-cols-5 gap-5">${D.templates.map(([t, g]) => imgCard(t, g, 'h-[152px]')).join('')}</div>
      </div>
      <div class="bg-white rounded-lg border border-gray-200 p-6">
        <div class="flex items-center gap-4 mb-5"><h2 class="text-lg font-semibold text-gray-900 flex-1">Your Campaigns</h2>${U.searchPill('Search', '#camp-grid', 'w-48')}${U.selectPill('Status:', 'All', ['All', 'Draft', 'Scheduled', 'Sent'], 'w-48')}${U.selectPill('', 'Sort', ['Newest', 'Oldest', 'A–Z'], 'w-48')}${U.viewToggle('camp')}</div>
        <div id="camp-grid" data-view-target="camp" data-grid-class="grid grid-cols-2 xl:grid-cols-4 gap-6" data-list-class="grid grid-cols-1 gap-3" class="grid grid-cols-2 xl:grid-cols-4 gap-6">${D.campaigns.map(([t, g]) => imgCard(t, g)).join('')}</div>
      </div>`;
    },
  };

  P.profile = {
    title: 'Profile',
    render() {
      const u = D.user;
      const field = (l, v, t = 'text') => `<label class="block mt-3"><span class="text-sm text-gray-700">${l}</span><input type="${t}" value="${esc(v)}" class="mt-1 w-full h-10 rounded border border-gray-300 px-3"/></label>`;
      return `<div class="max-w-3xl mx-auto">
        <h1 class="text-brand-orange text-lg border-b-2 border-brand-orange pb-1 mb-3">Profile</h1>
        <div class="rounded-md border border-gray-200 bg-white overflow-hidden">
          <div class="bg-gray-100 px-6 py-4"><h2 class="text-lg font-semibold text-primary-dark">Profile Information</h2><p class="text-gray-500">Update your account's profile information and email address</p></div>
          <div class="px-6 py-4">
            <p class="text-sm text-gray-700">Photo</p>${U.avatar(u.first + ' ' + u.last, 'navy', 'h-20 w-20 text-2xl mt-2')}
            <div class="flex gap-3 mt-3"><button class="border border-gray-300 rounded px-4 py-2 text-xs tracking-widest uppercase">Select a new photo</button><button class="border border-gray-300 rounded px-4 py-2 text-xs tracking-widest uppercase">Remove photo</button></div>
            ${field('First Name', u.first)}${field('Last Name', u.last)}${field('Email', u.email, 'email')}
            <div class="mt-3 flex items-center gap-3"><span class="text-sm text-gray-700">Phone Number</span>${U.toggle(true, true)}</div>
            <input value="${u.phone}" class="mt-2 w-full h-10 rounded border border-gray-300 px-3"/>
            <label class="block mt-3"><span class="text-sm font-semibold text-gray-700">Default Timezone</span><select class="mt-1 w-full h-10 rounded border border-gray-300 px-3 text-gray-600"><option>${u.tz}</option><option>America/New_York</option><option>America/Chicago</option></select></label>
            <div class="flex justify-end mt-5"><button data-toast="Profile saved (prototype)" class="bg-brand-orange text-white rounded px-6 py-2 text-xs font-semibold tracking-widest uppercase">Save</button></div>
          </div>
        </div></div>`;
    },
  };
})();
