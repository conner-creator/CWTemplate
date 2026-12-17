(function () {
  const { ui: U, data: D } = window.CW;
  const { esc } = U;
  const P = window.CW.pages;

  P['subscriber-lists'] = {
    title: 'Subscriber Lists',
    render() {
      return `
      <div class="flex items-center justify-between mb-5"><h1 class="text-2xl font-bold text-brand-orange">Subscriber List</h1>${U.btnOrange('New Subscriber List', U.modal('New Subscriber List', [{ label: 'Name', type: 'text' }, { label: 'Description', type: 'text' }]))}</div>
      <div class="flex items-center justify-between mb-5">${U.segmented('subs', ['Active', 'Archived'], 0, { wide: true })}${U.searchPill('Search', '#sub-rows', 'w-96')}</div>
      <div class="bg-white rounded-lg shadow-sm overflow-hidden">
        <div class="px-8 py-6"><label class="inline-flex items-center gap-3 text-xs uppercase tracking-wide text-gray-500"><input type="checkbox" data-select-all="#sub-rows" class="rounded border-gray-300"/>Select all</label></div>
        <table class="min-w-full">
          <thead class="bg-gray-50"><tr class="text-left text-xs uppercase tracking-wide text-gray-500"><th class="w-20"></th><th class="py-4 font-medium">Name ${icon('chevronDown', 'w-3 h-3 inline')}</th><th class="font-medium">Description</th></tr></thead>
          <tbody id="sub-rows">${D.subscriberLists.map(([n, d], i) => `<tr data-row class="${i % 2 ? 'bg-gray-50' : 'bg-white'} cursor-pointer hover:bg-primary-lightest" data-toast="Opening list: ${esc(n)}"><td class="pl-8 py-4"><input type="checkbox" class="rounded border-gray-300" onclick="event.stopPropagation()"/></td><td class="font-bold text-gray-900">${esc(n)}</td><td class="text-gray-800">${esc(d)}</td></tr>`).join('')}</tbody>
        </table>
      </div>`;
    },
  };

  P.newsletters = {
    title: 'Newsletters',
    render() {
      const rows = [['Firm Website Automation', 'Firm Website'], ['Sample - Social Landing Page Automation', 'Sample - Social Landing Page']];
      return `
      <div class="flex items-center justify-between mb-5"><h1 class="text-2xl font-bold text-brand-orange">Newsletters</h1>${U.btnOrange('Create', U.modal('Create Newsletter', [{ label: 'Name', type: 'text' }, { label: 'Website', type: 'select', options: ['Firm Website', 'Sample - Social Landing Page'] }, { label: 'Send', type: 'select', options: ['Monthly', 'Weekly'] }]))}</div>
      <div class="flex items-center gap-3 mb-5">${U.segmented('nl', ['Automated', 'Individual'])}<span class="flex-1"></span>${U.selectPill('', 'Active', ['Active', 'Paused', 'All'], 'w-44')}${U.searchPill('Search', '#nl-rows', 'w-72')}${U.selectPill('Website:', 'All', ['All', 'Firm Website'], 'w-72')}</div>
      <div class="bg-white rounded-lg shadow-sm overflow-hidden"><table class="min-w-full">
        ${U.th(['Name', 'Website', 'Status', 'Last Updates ' + icon('chevronUp', 'w-3 h-3 inline'), ''])}
        <tbody id="nl-rows">${rows.map(([n, w], i) => `<tr data-row class="${i % 2 ? 'bg-white' : 'bg-gray-50'}"><td class="px-6 py-5 font-bold text-gray-900">${esc(n)}</td><td class="px-6 text-gray-800"><span class="inline-flex items-center gap-1.5">${esc(w)}${icon('external', 'w-3.5 h-3.5')}</span></td>
          <td class="px-6"><span class="inline-flex items-center gap-3 text-gray-600">${U.toggle(true, true, 'data-toast-on="Automation resumed" data-toast-off="Automation paused"')}Active</span></td><td class="px-6 text-gray-600">Last updated 1 year ago</td>
          <td class="px-6 text-right whitespace-nowrap"><button data-remove-row class="mr-5">${icon('trash', 'w-5 h-5')}</button><button data-toast="Opening automation">${icon('chevronRight', 'w-5 h-5')}</button></td></tr>`).join('')}</tbody></table></div>`;
    },
  };
})();
