# CountingWorks PRO — Interactive Prototype

A clickable front-end copy of the CountingWorks PRO portal. Use it for marketing and asset creation: screenshots, demo videos, sales decks, onboarding GIFs and design explorations. You don't need a live account, and no real client data is involved.

- **No build step.** Open `index.html` in a browser, or serve the folder.
- **Works offline.** Tailwind v4 (browser build) and the Inter and Nunito fonts are stored in `assets/vendor/`.
- **Same design tokens as the app.** The production portal uses Tailwind v4 too. The colors, fonts, spacing and class names come from the live app's compiled CSS and computed styles, so classes carry over one-to-one.
- **All data is fictional.** Every name, email, firm and figure is in `assets/js/data.js`. Change it there to stage a scene.

```bash
# any static server works
npx serve .            # or: python3 -m http.server 3000
# then open http://localhost:3000/#/dashboard
```

## Structure

```
index.html                 Tailwind theme tokens (@theme) and script order
assets/
  css/app.css              The few styles utilities can't express (toggle, sidebar collapse, animations)
  js/icons.js              SVG icon set (sidebar icons taken from the live portal)
  js/data.js               All placeholder data and the sidebar nav definition
  js/ui.js                 Shared builders: page title, tabs, segmented control, pills, toggles, modals…
  js/app.js                Shell (sidebar and topbar), hash router, and every interaction
  js/pages/*.js            One render function per page, grouped by sidebar section
  vendor/                  Tailwind browser build and self-hosted fonts
scripts/capture.py         Playwright screenshot script (all routes, any viewport, retina)
docs/
  CAPTURE_NOTES.md         Page-by-page notes taken from the live portal (layout, colors, components)
  screenshots/             A screenshot of every prototype route at 1456×836
```

## Routes

| Sidebar | Route | Notes |
|---|---|---|
| Dashboard | `#/dashboard` | Today's Briefing (Action items / Client work kanban), schedule, firm snapshot, deadlines, client status, messages, prospects |
| Websites | `#/websites` | Status segment, filters, grid/list toggle |
| Blog Posts | `#/blog-posts` | Tabs, searchable table, pagination |
| MAX Intelligence | `#/max` | Session list, composer, suggestions, skills, automations. The chat works with canned replies. |
| Max Agents | `#/max-agents` | Hero, agent cards, expandable agent rows, Legacy tab |
| Playbooks | `#/playbooks` | Cards with star, active toggle, delete |
| ClientHub | `#/clienthub/{activity,prospects,clients,files,tasks,forms,inbox,payments,settings}` | Secondary tab bar. Inbox threads open and accept replies. |
| Workflow | `#/workflow` | Pipelines table plus tabs |
| Payments | `#/payments` | Chart, proposals, invoices, Paid Services, Settings, Time Tracking (working timer) |
| Forms | `#/forms` | Tabs, row kebab menus |
| Calendar | `#/calendar` | Mini month calendar with prev/next |
| Subscriber Lists | `#/subscriber-lists` | Select all, search |
| Newsletters | `#/newsletters` | Automation toggles |
| Ai Smart Bot | `#/smart-bot` | |
| Social Media | `#/social-media` | Dismissible "Action Needed" banner |
| Leads | `#/leads` | |
| Campaigns | `#/campaigns` | Template strip, campaign grid/list |
| Reviews | `#/reviews` | Overview, Templates, Quick Requests and Settings tabs |
| (avatar menu) | `#/profile` | |

## Interactions

Every interaction is declared with `data-*` attributes and handled in one place (`assets/js/app.js`), so new pages get them without writing JS:

| Attribute | Behaviour |
|---|---|
| `data-tabs="group"` + child `data-tab="key"` | Switches active styles (`data-on` / `data-off` classes) and shows `[data-panel-of="group"][data-panel="key"]` |
| `data-filter-rows="#id" data-attr="status"` on a tabs group | Filters `[data-row]` in `#id` by `data-status` (`all` shows everything) |
| `data-view="group"` on a tabs group | Grid/list toggle for `[data-view-target="group"]` |
| `data-search="#id"` on an input | Live-filters `[data-row]` children by text |
| `data-menu="panelId"` | Dropdown. Clicking outside or pressing Esc closes it. |
| `data-modal='{"title","fields","submit"}'` | Generic form modal (build it with `U.modal()`). Submitting shows a "prototype only" toast. |
| `role="switch"` (`U.toggle()`) | Toggle switch, with optional `data-toast-on` / `data-toast-off` |
| `data-toast="…"` | Shows a toast |
| `data-star`, `data-check`, `data-expand`, `data-dismiss`, `data-remove-row`, `data-select-all` | Favourite, mark done, accordion, dismiss card, simulated delete, check all |
| `.kanban-card` / `.kanban-col` | Drag and drop between columns (Dashboard → Client work) |
| ⌘/Ctrl + S or K | Search palette for pages and clients |
| Sidebar edge button | Collapse to an icon rail |

Nothing is saved anywhere. Reloading the page resets everything.

## Using it for assets

- **Stage data.** Edit `assets/js/data.js`: rename the firm user, change counts, add clients or prospects.
- **Deep-link.** Open a page directly with its hash route, such as `index.html#/clienthub/clients`.
- **Consistent captures.** `python scripts/capture.py` screenshots every route with Playwright. It defaults to a 1456×836 viewport; use `--width`, `--height`, `--scale 2` (retina) and `--full` to change that.
- **Pick a state.** Click a tab, open a modal or start a MAX conversation before you capture. For example, a MAX demo can start from a suggestion chip.

## Known differences from the live portal

- **Logo.** The CountingWorks PRO logo is rebuilt as a text wordmark. Before you produce external assets, replace the `.logo-full` span in `app.js` with the official SVG.
- **Images.** Website thumbnails, campaign images and empty-state illustrations are drawn with CSS/SVG placeholders, not the production images or stock photos.
- **Detail pages.** Editors, deep settings and multi-step builders aren't built. Buttons that would open them show a toast or a generic modal.
- **Simulated features.** MAX replies are canned (see `maxReply()` in `app.js`), and charts are static SVG.

## Adding a page

```js
// assets/js/pages/my-page.js
(function () {
  const { ui: U, data: D } = window.CW;
  window.CW.pages['my-page'] = {
    title: 'My Page',
    render() {
      return U.pageTitle('My Page', U.underlineTabs('mine', ['One', 'Two']), U.btnOrange('Create', U.modal('Create thing')))
        + `<div data-panel-of="mine" data-panel="0">…</div><div data-panel-of="mine" data-panel="1" class="hidden">…</div>`;
    },
  };
})();
```

Add a `<script>` tag for it in `index.html` before `app.js`. If it belongs in the sidebar, add an entry to `D.nav` in `data.js`.
