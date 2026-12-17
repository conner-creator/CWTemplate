(function () {
  const { ui: U, data: D } = window.CW;
  const { esc } = U;
  const P = window.CW.pages;

  /* A tiny fake website screenshot, so thumbnails need no images. */
  function siteThumb(w) {
    const themes = {
      dark: ['bg-slate-900', 'text-white', 'bg-gradient-to-br from-slate-800 to-slate-950'],
      light: ['bg-white', 'text-slate-800', 'bg-gradient-to-r from-sky-100 to-slate-200'],
      field: ['bg-white', 'text-slate-900', 'bg-gradient-to-r from-white via-amber-100 to-amber-400'],
      grid: ['bg-white', 'text-slate-800', 'bg-white'],
      navy: ['bg-slate-900', 'text-white', 'bg-gradient-to-br from-slate-900 to-blue-950'],
      split: ['bg-white', 'text-slate-900', 'bg-gradient-to-r from-white to-slate-300'],
    }[w.theme];
    const grid = w.theme === 'grid'
      ? `<div class="grid grid-cols-3 gap-1 p-2">${['bg-orange-200', 'bg-amber-300', 'bg-rose-200', 'bg-teal-500', 'bg-cyan-600', 'bg-slate-300'].map((c) => `<div class="${c} h-7 rounded-sm"></div>`).join('')}</div>`
      : '';
    return `<div class="h-[182px] overflow-hidden ${themes[0]} border-b border-gray-200 relative">
      <div class="flex items-center justify-between px-2 h-5 bg-white border-b border-gray-100"><span class="text-[9px] font-black text-slate-800">ABC</span><span class="flex gap-1">${'<i class="block w-4 h-[3px] bg-gray-300"></i>'.repeat(4)}</span><span class="w-8 h-2.5 rounded-sm bg-blue-800"></span></div>
      <div class="${themes[2]} h-20 px-3 flex items-center ${themes[1]}"><p class="text-[10px] font-bold leading-tight max-w-[60%]">${esc(w.hero)}</p></div>
      ${grid || `<div class="px-4 py-3 space-y-1.5"><i class="block h-1.5 w-2/3 mx-auto bg-slate-300 rounded"></i><i class="block h-1 w-3/4 mx-auto bg-slate-200 rounded"></i><i class="block h-1 w-1/2 mx-auto bg-slate-200 rounded"></i><span class="block w-10 h-3 mx-auto mt-2 bg-blue-800 rounded-sm"></span></div>`}
      <div class="absolute right-0 top-0 w-2 h-full bg-gray-300/80"></div>
    </div>`;
  }

  P.websites = {
    title: 'Websites',
    render() {
      return `
      <div class="flex items-center justify-between mb-5"><h1 class="text-2xl font-bold text-brand-orange">Websites</h1>${U.btnOrange('New Website', U.modal('New Website', [{ label: 'Website name', type: 'text' }, { label: 'Type', type: 'select', options: ['Full Website', 'Landing Page', 'MicroSite'] }]), true)}</div>
      <div class="flex items-center gap-2.5">
        ${U.segmented('site-status', ['Published', 'Unpublished', 'Archived'])}
        ${U.searchPill('Search', '#site-grid', 'w-72')}
        ${U.selectPill('Category:', 'All', ['All', 'Full Website', 'Landing Page', 'MicroSite'], 'flex-1')}
        ${U.selectPill('Show:', '8', ['8', '16', '32'], 'flex-1')}
      </div>
      <div class="flex justify-end mt-8 mb-3"><button type="button" data-toast="Filters cleared" class="inline-flex items-center gap-1.5 text-gray-700 font-semibold">${icon('refresh', 'w-4 h-4')}Clear Filters</button></div>
      <div class="bg-white rounded-lg border border-gray-200 shadow-xs">
        <div class="flex items-center justify-between px-5 py-4 border-b border-gray-200"><h2 class="font-semibold text-gray-900">Most Recent</h2>${U.viewToggle('sites')}</div>
        <div id="site-grid" data-view-target="sites" data-grid-class="grid grid-cols-2 xl:grid-cols-4 gap-3 p-5" data-list-class="grid grid-cols-1 gap-2 p-5" class="grid grid-cols-2 xl:grid-cols-4 gap-3 p-5">
          ${D.websites.map((w) => `<a data-row href="javascript:void 0" data-toast="Opening editor for ${esc(w.name)} (prototype)" class="block rounded-md border border-gray-200 overflow-hidden hover:shadow-md transition-shadow bg-white">
            ${siteThumb(w)}
            <div class="flex items-center justify-between gap-2 px-5 py-3.5"><span class="truncate text-gray-800 text-[17px]">${esc(w.name)}</span><span class="shrink-0 rounded-full bg-gray-100 shadow-sm px-3 py-1 text-[15px] text-gray-800">${w.type}</span></div>
          </a>`).join('')}
        </div>
      </div>`;
    },
  };

  P['blog-posts'] = {
    title: 'Blog Posts',
    render() {
      return `
      <h1 class="text-2xl font-bold text-brand-orange mb-5">Blog Management</h1>
      <div class="bg-white rounded-lg border border-gray-200 overflow-hidden mb-5">
        <div class="bg-blue-50 px-4 py-2.5 text-sm text-primary-dark flex items-center gap-2 font-inter">${icon('info', 'w-4 h-4 text-primary-dark')}Filter your blog posts by website using the dropdown below</div>
        <div class="p-4"><select class="w-[486px] h-9 rounded border border-gray-300 px-3 text-sm text-gray-500"><option>All websites</option><option>Sample - Social Landing Page</option><option>Tax Pros Website</option></select></div>
      </div>
      <div class="bg-white rounded-lg border border-gray-200">
        ${U.cardTabs('blog', ['My Posts', 'Post Categories', 'Posts Library', 'Blog Automation', 'Settings'], 0, 2)}
        <div data-panel-of="blog" data-panel="0" class="p-4">
          <div class="flex items-center justify-between mb-4">
            <label class="relative w-[366px]"><span class="absolute left-3 top-2.5 text-gray-500">${icon('search', 'w-5 h-5')}</span><input data-search="#posts" placeholder="Search posts..." class="w-full h-10 pl-10 pr-3 rounded border border-gray-300 text-sm"/></label>
            <button class="text-sm text-gray-600 inline-flex items-center gap-1 mr-4" data-toast="Filter: All posts">All posts ${icon('chevronDown', 'w-3.5 h-3.5')}</button>
          </div>
          <div class="border border-gray-200 rounded overflow-x-auto">
            <table class="min-w-full text-sm font-inter">
              ${U.th(['Name', 'Website', 'Categories', 'Tags', 'Status', 'Publish Date', 'Views', ''])}
              <tbody id="posts" class="divide-y divide-gray-200">
                ${D.posts.map((p, i) => `<tr data-row class="hover:bg-gray-50">
                  <td class="px-6 py-3.5 min-w-[420px]"><p class="font-semibold text-gray-900">${esc(p)}</p><p class="mt-1 text-xs text-gray-600 inline-flex items-center gap-1"><span class="text-amber-500">${icon('max', 'w-4 h-4')}</span>Playbooks</p></td>
                  <td class="px-6 whitespace-nowrap text-gray-700">Sample - Social Landing Page</td>
                  <td class="px-6"><span class="bg-blue-100 text-blue-900 px-1 py-0.5 rounded-sm whitespace-nowrap">Tax Problems</span></td>
                  <td class="px-6"><span class="bg-blue-100 text-blue-900 px-1 py-0.5 rounded-sm whitespace-nowrap">${i === 0 ? 'Tax Planning' : 'IRS'}</span></td>
                  <td class="px-6"><span class="text-emerald-700 bg-emerald-50 rounded-full px-2 py-0.5 text-xs font-semibold">Published</span></td>
                  <td class="px-6 whitespace-nowrap text-gray-600">Oct 0${(i % 9) + 1}, 2025 05:52pm</td>
                  <td class="px-6 whitespace-nowrap text-gray-600">0 views</td>
                  <td class="px-6 whitespace-nowrap text-sm"><button class="text-primary-base hover:underline" data-toast="Opening editor">Edit</button> <button class="ml-2 text-gray-600 hover:underline" data-toast="Post duplicated">Duplicate</button> <button class="ml-2 text-red-600 hover:underline" data-remove-row>Delete</button></td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>
          <div class="mt-4 flex items-center justify-between text-sm text-gray-600"><span>Showing 1 to 10 of 24 results</span>
            <div class="inline-flex rounded-md border border-gray-300 overflow-hidden">${['‹', '1', '2', '3', '›'].map((p, i) => `<button class="px-3 py-1.5 ${i === 1 ? 'bg-gray-100 font-semibold' : 'bg-white'} border-r border-gray-300 last:border-0">${p}</button>`).join('')}</div></div>
        </div>
        <div data-panel-of="blog" data-panel="1" class="hidden p-6">
          <div class="flex justify-between mb-4"><h3 class="font-semibold">Post Categories</h3>${U.btnNavy('New Category', U.modal('New Category', [{ label: 'Category name', type: 'text' }]))}</div>
          <div class="flex flex-wrap gap-2">${['Tax Problems', 'Tax Planning', 'IRS', 'Small Business', 'Retirement', 'Real Estate'].map((c) => `<span class="bg-blue-100 text-blue-900 px-2 py-1 rounded text-sm">${c}</span>`).join('')}</div>
        </div>
        ${[2, 3, 4].map((n) => `<div data-panel-of="blog" data-panel="${n}" class="hidden p-10 text-center text-gray-500">${icon('lock', 'w-8 h-8 mx-auto text-gray-300')}<p class="mt-2">Available on higher plans.</p></div>`).join('')}
      </div>`;
    },
  };

  P['smart-bot'] = {
    title: 'Ai Smart Bot',
    render() {
      return `
      <h1 class="text-2xl font-bold text-brand-orange mb-6">Ai Smart Bot</h1>
      <div class="flex items-center justify-between mb-8">${U.searchPill('Search', '#bots', 'w-64')}${U.btnOrange('Create', U.modal('Create Smart Bot', [{ label: 'Bot name', type: 'text' }, { label: 'Site', type: 'select', options: ['Tax Pros Website', 'Sample - Full Site'] }]))}</div>
      <div class="bg-white rounded-lg shadow-sm overflow-hidden">
        <table class="min-w-full">
          ${U.th(['Name', 'Status', 'Site', 'Last Updated ' + icon('chevronUp', 'w-3.5 h-3.5 inline'), ''])}
          <tbody id="bots">
            <tr data-row class="border-t border-gray-100"><td class="px-6 py-4 font-bold">TaxBot Chat</td><td class="px-6"><span class="inline-flex items-center gap-2">${U.toggle(true, true)}Active</span></td><td class="px-6 text-gray-800">Tax Pros Website</td><td class="px-6 text-gray-800">2 years ago</td>
              <td class="px-6 text-right whitespace-nowrap"><button data-remove-row class="text-gray-800 mr-4">${icon('trash', 'w-5 h-5')}</button><button data-toast="Opening bot settings" class="text-gray-800">${icon('chevronRight', 'w-5 h-5')}</button></td></tr>
          </tbody>
        </table>
      </div>`;
    },
  };

  P['social-media'] = {
    title: 'Social Media',
    render() {
      return `
      <h1 class="text-2xl font-bold text-brand-orange mb-3">Social Media</h1>
      <div data-dismissible class="flex items-center gap-4 rounded-md bg-amber-200 px-8 py-3.5 mb-5">
        <span class="h-8 w-8 rounded-md bg-orange-500 text-white flex items-center justify-center">${icon('info', 'w-4 h-4')}</span>
        <p class="flex-1 text-orange-600">Action Needed: You don't have any integration set up yet.</p>
        <button ${U.modal('Connect a social account', [{ label: 'Platform', type: 'select', options: ['Facebook', 'LinkedIn', 'Instagram', 'X'] }], 'Connect')} class="rounded-md bg-brand-orange px-6 py-2 text-white">Click here to create new integration</button>
      </div>
      <div class="flex items-center gap-4 mb-5">${U.searchPill('Search', '', 'w-96')}${U.selectPill('Sites:', 'All', ['All', 'Tax Pros Website'], 'w-96')}<span class="ml-auto">${U.btnOrange('Create', U.modal('Create post', [{ label: 'Post text', type: 'textarea' }, { label: 'Schedule', type: 'date' }], 'Schedule'))}</span></div>
      <div class="bg-white rounded-lg shadow-sm">
        <div class="flex items-center justify-between px-5 py-4 border-b border-gray-200"><h2 class="font-semibold text-gray-900">Most Recent</h2>${U.viewToggle('social')}</div>
        ${U.emptyState('No sites found.', 'monitor')}
      </div>`;
    },
  };

  P.reviews = {
    title: 'Reviews',
    render() {
      const bars = [['5', 'bg-teal-500'], ['4', 'bg-emerald-300'], ['3', 'bg-yellow-400'], ['2', 'bg-orange-400'], ['1', 'bg-red-500']];
      return `
      <h1 class="text-2xl font-bold text-brand-orange mb-4">Reviews</h1>
      <div class="flex items-center justify-between mb-5">${U.segmented('reviews', ['Overview', 'Templates', 'Quick Requests', 'Settings'], 0, { wide: true })}${U.selectPill('Site:', 'All', ['All', 'Tax Pros Website'], 'w-72')}</div>
      <div data-panel-of="reviews" data-panel="0">
        <div class="grid grid-cols-12 gap-5">
          <div class="col-span-4 flex flex-col gap-4">${[['Total Reviews', 0], ['New Reviews this Month', 0], ['Invites Sent this Month', 0]].map(([l, v]) => `<div class="bg-white rounded-md shadow-sm px-6 py-5"><p class="text-sm text-gray-600">${l}</p><p class="text-3xl text-gray-900 mt-1">${v}</p></div>`).join('')}</div>
          <div class="col-span-8 bg-white rounded-md shadow-sm px-6 py-6">
            <div class="flex justify-between"><h2 class="text-2xl font-bold text-gray-900">Avg. Review Score</h2><button data-toast="Reviews synced" class="text-sm text-gray-400 inline-flex items-center gap-1.5">${icon('refresh', 'w-4 h-4')}Sync Reviews</button></div>
            <p class="mt-3 flex items-center gap-3"><span class="text-3xl font-bold">0.0</span><span class="flex text-gray-200">${icon('starSolid', 'w-5 h-5').repeat(5)}</span><span class="text-sm">0 reviews</span></p>
            <div class="mt-6 space-y-3">${bars.map(([n, c]) => `<div class="flex items-center gap-3 text-sm"><b class="w-4">${n}</b><div class="flex-1 h-5 bg-gray-100 rounded-sm relative"><span class="absolute left-0 top-0 h-full w-0.5 ${c}"></span></div><b class="w-12 text-right">0%</b><span class="w-10 text-right text-gray-600">0</span></div>`).join('')}</div>
          </div>
        </div>
        <div class="mt-5 bg-white rounded-md shadow-sm p-6">
          <div class="flex items-center justify-between"><h2 class="text-2xl text-gray-900">Reviews</h2><div class="flex gap-3">${U.searchPill('Search', '', 'w-64')}${U.selectPill('Source:', 'All', ['All', 'Google', 'Facebook'], 'w-72')}</div></div>
          ${U.emptyState('No reviews yet.', 'monitor')}
        </div>
      </div>
      <div data-panel-of="reviews" data-panel="1" class="hidden bg-white rounded-md shadow-sm p-8">
        <div class="flex justify-between mb-4"><h2 class="text-lg font-semibold">Review request templates</h2>${U.btnOrange('New Template', U.modal('New Template', [{ label: 'Template name', type: 'text' }, { label: 'Message', type: 'textarea' }]))}</div>
        ${['Post-filing thank you', 'Annual check-in', 'New client welcome'].map((t) => `<div class="flex items-center justify-between border-t border-gray-100 py-3"><span>${t}</span>${U.toggle(true, true)}</div>`).join('')}
      </div>
      <div data-panel-of="reviews" data-panel="2" class="hidden bg-white rounded-md shadow-sm p-8 max-w-xl">
        <h2 class="text-lg font-semibold mb-4">Send a quick review request</h2>
        <label class="block text-sm mb-1">Client email</label><input class="w-full h-10 border border-gray-300 rounded px-3 mb-4" placeholder="client@example.com"/>
        ${U.btnOrange('Send Request', 'data-toast="Review request sent (prototype)"')}
      </div>
      <div data-panel-of="reviews" data-panel="3" class="hidden bg-white rounded-md shadow-sm p-8">
        ${['Auto-send after invoice is paid', 'Include Google review link', 'Include Facebook review link'].map((t, i) => `<div class="flex items-center justify-between border-b border-gray-100 py-3"><span>${t}</span>${U.toggle(i !== 2)}</div>`).join('')}
      </div>`;
    },
  };
})();
