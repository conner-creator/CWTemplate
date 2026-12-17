/* Placeholder data. Every person, firm and email here is fictional — swap freely for asset shoots. */
(function () {
  const D = {};

  D.user = { first: 'Jordan', last: 'Avery', email: 'jordan.avery@averytaxgroup.com', phone: '(555) 201-4410', tz: 'America/Los_Angeles' };
  D.firm = { credits: '3,635/251,000', notifications: 5 };

  D.nav = [
    { section: null, items: [
      { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
      { id: 'websites', label: 'Websites', icon: 'websites' },
      { id: 'blog-posts', label: 'Blog Posts', icon: 'blog' },
      { id: 'max', label: 'MAX Intelligence', icon: 'max' },
      { id: 'max-agents', label: 'Max Agents', icon: 'sparkles' },
      { id: 'playbooks', label: 'Playbooks', icon: 'playbooks' },
    ]},
    { section: 'Manage Clients', items: [
      { id: 'clienthub', label: 'ClientHub', icon: 'clienthub' },
      { id: 'workflow', label: 'Workflow', icon: 'workflow' },
      { id: 'payments', label: 'Payments', icon: 'payments' },
      { id: 'forms', label: 'Forms', icon: 'forms' },
      { id: 'calendar', label: 'Calendar', icon: 'calendar' },
    ]},
    { section: 'Communication', items: [
      { id: 'subscriber-lists', label: 'Subscriber Lists', icon: 'subscribers' },
      { id: 'newsletters', label: 'Newsletters', icon: 'newsletters' },
      { id: 'smart-bot', label: 'Ai Smart Bot', icon: 'bot' },
    ]},
    { section: 'Marketing', items: [
      { id: 'social-media', label: 'Social Media', icon: 'social' },
      { id: 'leads', label: 'Leads', icon: 'leads' },
      { id: 'campaigns', label: 'Campaigns', icon: 'campaigns' },
      { id: 'reviews', label: 'Reviews', icon: 'reviews' },
    ]},
  ];

  D.clients = [
    { name: 'Avery Holt', email: 'avery.holt@example.com', phone: '-', tags: [['529 Plans', 'pink'], ['+4', 'gray']], staff: 'Morgan Ellis', status: 'active', login: '07/27/2025 03:18 PM', upload: '12/29/2025 01:42 PM', star: false, actions: ['user', 'doc'] },
    { name: 'Bianca Moreno', email: 'bianca@moreno-cfo.example', phone: '-', tags: [['tax_problems', 'red']], staff: 'Morgan Ellis', status: 'active', login: '01/30/2026 01:12 PM', upload: '01/07/2026 03:09 PM', star: true, actions: ['bell', 'user', 'doc'] },
    { name: 'Caleb Nguyen', email: 'caleb.nguyen@example.com', phone: '-', tags: [['tax_problems', 'red'], ['priority', 'gray']], staff: 'Morgan Ellis', status: 'active', login: 'Never', upload: 'Never', star: false, actions: ['user', 'doc'] },
    { name: 'Dana Whitaker', email: 'dana.whitaker@example.com', phone: '(555) 123-1234', tags: [['Dentists', 'red'], ['Real Estate', 'gray']], staff: '-', status: 'active', login: 'Never', upload: '03/20/2025 01:53 PM', star: false, actions: ['mail', 'user', 'doc'] },
    { name: 'Elena Park', email: 'elena.park@example.com', phone: '-', tags: [], staff: 'Morgan Ellis', status: 'active', login: '06/07/2025 11:44 AM', upload: 'Never', star: false, actions: ['mail', 'user', 'doc'] },
    { name: 'Felix Grant', email: 'felix.grant@example.com', phone: '(555) 585-7371', tags: [['Real Estate', 'gray'], ['+2', 'gray']], staff: '-', status: 'active', login: '07/14/2025 04:32 PM', upload: '03/20/2025 01:53 PM', star: false, actions: ['user', 'doc'] },
    { name: 'Grace Lindqvist', email: 'grace@lindqvist.example', phone: '(555) 123-1231', tags: [['Dentists', 'red'], ['Real Estate', 'gray']], staff: '-', status: 'inactive', login: 'Never', upload: 'Never', star: false, actions: ['mail', 'user', 'doc'] },
    { name: 'Hector Ruiz', email: 'hector.ruiz@example.com', phone: '(555) 410-2291', tags: [['S Corp', 'gray']], staff: 'Morgan Ellis', status: 'pending', login: 'Never', upload: 'Never', star: false, actions: ['mail', 'user', 'doc'] },
  ];

  D.prospects = [
    ['Riley Brooks', 'Harborview Realty Group', '06/01/2026 06:30 PM'],
    ['Sam Okafor', 'Keystone Home Partners', '05/31/2026 06:30 PM'],
    ['Priya Desai', 'Sunset Coast Realty', '05/31/2026 06:30 PM'],
    ['Logan Pierce', 'Signal Sign Co.', '05/31/2026 06:30 PM'],
    ['Marcus Bell', 'Northgate REALTORS, Inc.', '05/30/2026 06:30 PM'],
    ['Diane Foster', 'Summit Realty Advisors, LLC', '05/30/2026 06:30 PM'],
    ['Ryan Castillo', 'Lakeshore Realty', '05/30/2026 06:30 PM'],
    ['Kara Hughes', 'Meridian Title, Inc.', '05/29/2026 06:30 PM'],
    ['Nora Lindgren', 'Brightpath Realty LLC', '05/29/2026 06:30 PM'],
  ];

  D.messages = [
    { name: 'Caleb Nguyen', date: '01/07/2026 03:55 PM', text: 'Test', you: true, time: '1mo ago' },
    { name: 'Felix Grant', date: '01/29/2026 12:15 PM', text: 'Thank you for sending me this info. It clarifies a lot for this year.', time: '2mos ago' },
    { name: 'Elena Park', date: '06/07/2025 11:51 AM', text: 'Hi, yes we need some options to save for college next year.', time: '9mos ago', unread: true },
    { name: 'Avery Holt', date: '04/12/2025 07:37 AM', text: 'This is a client test', time: '9mos ago', unread: true },
    { name: 'Hector Ruiz', date: '04/10/2025 09:02 AM', text: 'We hope this message finds you well — quick reminder about documents.', time: '9mos ago', unread: true },
  ];

  D.deadlines = [
    ['Nov 29', 'Felix Grant — Quarterly estimate review'],
    ['Jan 30', 'Caleb Nguyen — Engagement letter'],
    ['Feb 26', 'Avery Holt — Onboarding project'],
    ['Sep 5', 'Bianca Moreno — Review Tax Return'],
    ['Sep 5', 'Bianca Moreno — Upload W2s and 1099s'],
    ['Sep 5', 'Bianca Moreno — Prepare Tax Return'],
    ['Sep 5', 'Dana Whitaker — Get Bank Access'],
    ['Sep 5', 'Dana Whitaker — Missing 1099 for S Corp'],
    ['Sep 5', 'Dana Whitaker — Review documents'],
    ['Sep 5', 'Hector Ruiz — Send in tax documents'],
  ];

  D.briefing = [
    { lead: "I've flagged Bianca Moreno's proposal", rest: ' as the clearest item to move forward, since it is waiting for your review.', follow: 2,
      followups: ['Open the proposal and confirm the fee schedule', 'Send a short note letting Bianca know it is ready to sign'] },
    { lead: "I've grouped 9 older client to-dos", rest: ', including <strong class="font-bold text-gray-900">four items for Hector Ruiz</strong>, <strong class="font-bold text-gray-900">three for Dana Whitaker</strong>, and one each for Elena Park and Felix Grant. I\'d bring Hector\'s missing information and Dana\'s return-related items forward before working through the rest.', follow: 3,
      followups: ['Request missing 1099s from Hector Ruiz', 'Move Dana Whitaker\'s return to Review', 'Archive stale to-dos older than 180 days'] },
    { lead: "I've grouped the unread client messages", rest: ' as a lower-priority review item. Most are older conversations, so I wouldn\'t let them drive the day unless one of these clients is already on your list.', follow: 2,
      followups: ['Draft replies to 3 unread messages', 'Mark older threads as read'] },
  ];

  D.kanban = {
    workflow: 'Individual Tax Preparation Workflow',
    columns: [
      { name: 'Onboard Client - Send Client Engagement Letter', cards: [] },
      { name: 'Send Tax Organizer', cards: [{ client: 'Caleb Nguyen', priority: 'Medium', title: 'Organizer follow-up', desc: 'Waiting on organizer upload', due: 'Due Jan 31', overdue: true }] },
      { name: 'Review Tax Organizer and Documents', cards: [] },
      { name: 'Tax Interview', cards: [] },
    ],
  };

  D.websites = [
    { name: 'Logo & Services', type: 'Full Website', hero: 'Find the Services that Fit Your Expertise', theme: 'dark' },
    { name: 'Sample - Full Site', type: 'Full Website', hero: 'If You\'ve Never Hired a Top-Notch Accountant, Your Business Is Leaking Cash', theme: 'light' },
    { name: 'Sample - Landing', type: 'Landing Page', hero: 'Accounting Help for Farmers, Livestock, and Agriculture Businesses', theme: 'field' },
    { name: 'Sample - Learning Center', type: 'MicroSite', hero: 'Learning Center', theme: 'grid' },
    { name: 'Bookkeeping Landing', type: 'Landing Page', hero: 'Virtual Bookkeeping… the simple solution for your accounting needs.', theme: 'navy' },
    { name: 'Tax Pros Website', type: 'Full Website', hero: 'Looking for a proven tax planner with over a decade of tax saving expertise?', theme: 'split' },
  ];

  D.posts = [
    'Peace of Mind Year-Round: Resolving IRS Tax Issues with Expert Assistance',
    'Avoiding Future IRS Problems: Your Guide to Peace of Mind',
    'Understanding Innocent Spouse Relief: Solutions for IRS Tax Problems',
    'The Cost of Ignoring IRS Debt',
    'Audit Anxiety: Surviving an IRS Audit',
    'Understanding IRS Liens & Levies: Essential Tax Resolution Guidance',
    'Offer in Compromise: Is It Right for You?',
    'Payroll Tax Problems and How to Fix Them',
    'What to Do When You Receive an IRS Notice',
    'Penalty Abatement: First-Time Relief Explained',
  ];

  D.sessions = [
    ['Yesterday', [['Can you show me this week\'s deadlines', 'Wed']]],
    ['Last 7 days', [['Use Practice Improvement tips', 'Mon']]],
    ['Last 30 days', [['Create a proposal for Bianca', 'Dec 10'], ['Pending to-dos', 'Dec 10'], ['Every Monday send a summary', 'Dec 9'], ['Migrate from TaxDome', 'Dec 8'], ['What clients have overdue items', 'Dec 4'], ['Draft a friendly reminder', 'Dec 3'], ['Draft a friendly welcome', 'Dec 2'], ['Draft a short follow-up', 'Dec 2']]],
  ];

  D.skills = [
    ['sparkles', 'Migrate from TaxDome', 'Bring your clients, jobs, tasks, invoices, notes and documents over in one pass.'],
    ['lightbulb', 'Client Advisory', 'Find advisory opportunities in your client base.'],
    ['globe', 'Website Content Management', 'Use when the user wants to write a blog post or article for their site.'],
    ['sparkles', 'Onboard Client', 'MAX onboards the client — you confirm only what needs a human.'],
  ];

  D.suggestions = ['Tax Planning for Professional Entertainers', 'Tax Strategies for Financial Advisors', 'Tax Strategies for Architects and Designers', 'Tax Strategies for Content Streamers', 'Real Estate Tax Strategies', 'Max and the latest tax updates'];

  D.playbooks = [
    ['Prospecting', 'Student Loan Planning Campaign', 'Capture high-intent organic traffic (SEO/GEO) and convert cold leads or traditional tax preparation clients into highly profitable, year-round advisory relationships.', true, 'return'],
    ['Retention', 'Retire Smarter Playbook - Fully Expanded 12-Month Cadence', 'Turn near-retirement clients (ages 55–70) into advisory clients while positioning the firm as the go-to resource for retirement tax planning.', false, 'return'],
    ['Prospecting', 'My Advisor Is Reactive, I Need a Partner', 'Helping business owners understand the difference between compliance and proactive guidance', false, 'return'],
    ['Retention', 'Social Security MAX', "Social Security Is Not Just a Retirement Decision. It's a Tax Planning Decision.", false, 'return'],
    ['Workflow', 'Engagement Letter Playbook Process Flow', 'Automated workflow for managing engagement letter creation, review, and delivery to clients.', null, 'return'],
    ['Prospecting', 'New Leads Playbook', 'Nurture new website leads with a five-touch welcome sequence.', true, 'delete'],
    ['Workflow', 'CFO Advisory Journey Playbook', 'Move monthly bookkeeping clients into a fractional CFO engagement.', false, 'return'],
    ['Prospecting', "I Don't Know My Numbers Until It's Too Late", 'Show business owners the value of monthly financial visibility.', false, 'return'],
  ];

  D.pipelines = [
    ['Client Onboarding', 1, '-', 4], ['Individual Tax Preparation Workflow', 1, 'None', 0], ['Business Returns 2026', 0, '-', 0],
    ['Bookkeeping Monthly Close', 1, '-', 3], ['Payroll Setup', 0, 'None', 0], ['Advisory Onboarding', 0, '-', 0],
  ];

  D.invoices = [
    ['Felix Grant', 'felix.grant@example.com', 'UJLKHOWD', '$700.00', 'Pending'],
    ['Felix Grant', 'felix.grant@example.com', 'POQZF4NY', '$500.00', 'Pending'],
    ['Bianca Moreno', 'bianca@moreno-cfo.example', 'K2LM88QA', '$1,250.00', 'Paid'],
    ['Dana Whitaker', 'dana.whitaker@example.com', 'ZX7P0QRT', '$325.00', 'Paid'],
  ];

  D.formsSent = [
    ['Avery Holt', 'avery.holt@example.com'], ['Bianca Moreno', 'bianca@moreno-cfo.example'], ['Caleb Nguyen', 'caleb.nguyen@example.com'],
    ['Dana Whitaker', 'dana.whitaker@example.com'], ['Elena Park', 'elena.park@example.com'], ['Felix Grant', 'felix.grant@example.com'],
    ['Grace Lindqvist', 'grace@lindqvist.example'], ['Hector Ruiz', 'hector.ruiz@example.com'], ['Ivy Chen', 'ivy.chen@example.com'], ['Jonah Weiss', 'jonah.weiss@example.com'],
  ];

  D.subscriberLists = [['Accounting Lead', 'Accounting Lead'], ['Clients', 'Client List'], ['Imported Contacts', 'CSV import'], ['New subscriber List 1/5/2026', 'Leads'], ['Quarterly Newsletter', 'Newsletter readers'], ['Real Estate Owners', 'Sample group'], ['Small Business', 'Owners & operators'], ['Webinar Signups', 'Events']];

  D.leads = [
    ['Riley', 'Brooks', '(555) 465-6644', 'riley@harborview.example'], ['Sam', 'Okafor', '(555) 999-5067', 'sam@keystonehome.example'],
    ['Priya', 'Desai', '(555) 557-3020', 'priya@sunsetcoast.example'], ['Logan', 'Pierce', '(555) 448-9689', 'logan@signalsign.example'],
    ['Marcus', 'Bell', '(555) 509-7653', 'marcus@northgate.example'], ['Diane', 'Foster', '(555) 747-4516', 'diane@summitra.example'],
    ['Ryan', 'Castillo', '(555) 327-0966', 'ryan@lakeshore.example'], ['Kara', 'Hughes', '(555) 852-1753', 'kara@meridiantitle.example'],
    ['Nora', 'Lindgren', '(555) 727-2280', 'nora@brightpath.example'], ['Tess', 'Monroe', '(555) 438-8811', 'tess@premierprops.example'],
  ];

  D.templates = [['U.S. 250th Anniversary', 'from-blue-900 to-red-700'], ['Feast of Booths', 'from-amber-200 to-lime-400'], ['Yom Kippur', 'from-stone-300 to-amber-700'], ['Rosh Hashanah', 'from-red-400 to-amber-500'], ['Passover', 'from-stone-800 to-amber-800']];
  D.campaigns = [['Cancellation of Debt After Death', 'from-slate-300 to-slate-500'], ['Rebranding Announcement', 'from-indigo-500 to-orange-400'], ['Hazards of Filing Married Separate', 'from-cyan-300 to-amber-200'], ['Who Claims the Child?', 'from-sky-200 to-indigo-300'], ['Year-End Tax Checklist', 'from-teal-300 to-teal-600'], ['New Client Portal', 'from-yellow-200 to-yellow-400'], ['Small Business Saturday', 'from-fuchsia-500 to-orange-400'], ['Quarterly Estimates Due', 'from-blue-100 to-blue-400']];

  D.files = [
    ['Untitled spreadsheet (3).xlsx', 'Caleb Nguyen', 'Jordan Avery', '10/27/2026 12:10 PM', 'none'],
    ['f1099msc.pdf', 'Caleb Nguyen', 'Caleb Nguyen', '01/07/2026 03:55 PM', 'view'],
    ['Sample Return.pdf', 'Bianca Moreno', 'Morgan Ellis', '01/07/2026 03:09 PM', 'na'],
    ['f1099msc.pdf', 'Avery Holt', 'Jordan Avery', '12/29/2025 01:42 PM', 'na'],
    ['f1099msc.pdf', 'Caleb Nguyen', 'Jordan Avery', '12/23/2025 01:42 PM', 'view'],
    ['Tax Manager Flyer.pdf', 'Caleb Nguyen', 'Jordan Avery', '12/23/2025 04:26 PM', 'view'],
    ['Compensation_Explainer.pdf', 'Avery Holt', 'Morgan Ellis', '11/19/2025 01:19 PM', 'na'],
  ];

  D.jobs = [
    ['Onboarding project', "Obtain and record client's banking information, including bank name, contact information, account numbers", 'Client Onboarding', 'Avery Holt', 'Feb 27, 2026'],
    ['Organizer follow-up', 'Send Tax Organizer', 'Individual Tax...', 'Caleb Nguyen', 'Jan 31, 2026'],
    ['Monthly close', 'Receive information from client', 'Bookkeeping Monthly Close', 'Felix Grant', 'Nov 30, 2026'],
  ];

  D.notifications = [
    ['RB', 'Lead contact added from website contact form', 'a year ago'],
    ['PD', 'Lead contact added from website contact form', '2 years ago'],
    ['ME', 'Morgan Ellis mentioned you in a comment', '2 years ago'],
    ['HR', 'Hector Ruiz uploaded 2 documents', '2 years ago'],
    ['BM', 'Bianca Moreno signed an engagement letter', '2 years ago'],
  ];

  window.CW = window.CW || {};
  window.CW.data = D;
})();
