// Copyright 2026 Edward Rajah
// SPDX-License-Identifier: Apache-2.0

/**
 * The guard rules, in one place so the landing page and the docs cannot drift
 * apart. Sourced from plugins/browser-guard.ts and docs/AGENTS.fragment.md.
 * Synced with v0.2.0 of the plugin (see CHANGELOG there).
 */
export interface GuardRule {
  id: string
  verdict: 'allow' | 'deny'
  call: string
  rule: string
  why: string
}

export const GUARDS: GuardRule[] = [
  {
    id: 'browser-close',
    verdict: 'deny',
    call: 'browser_close',
    rule: 'Always denied',
    why: 'browser_close tears down the shared Chrome, and every instance attached to it loses its tabs in the same instant. There is no undo and no way to know how much work was in flight. The wrapper also passes --shared-browser-context, so Playwright itself refuses it even in a --pure session where this plugin never loaded.',
  },
  {
    id: 'code-close',
    verdict: 'deny',
    call: 'browser_run_code_unsafe',
    rule: 'Close code denied',
    why: 'browser.close(), context.close(), page.close() and raw CDP Browser.close / Target.closeTarget inside the arbitrary-code tools get the same refusal as browser_close. It is a pattern filter, not a sandbox. Determined JavaScript will find another spelling.',
  },
  {
    id: 'shell-kill',
    verdict: 'deny',
    call: 'bash',
    rule: 'Shell kills denied',
    why: 'chrome-cdp-profile --stop from inside an instance, or pkill aimed at the CDP port, stops Chrome for everyone still using it. Stop the browser from your own terminal, when nothing is attached. Ordinary shell work passes untouched.',
  },
  {
    id: 'last-tab',
    verdict: 'deny',
    call: 'browser_tabs close',
    rule: 'Never the last tab',
    why: 'Closing the final page exits the browser, which is the same failure by a different door. The guard refuses whichever index would land on it.',
  },
  {
    id: 'explicit-index',
    verdict: 'deny',
    call: 'browser_tabs close',
    rule: 'Explicit index required',
    why: 'A close with no index names no tab. The MCP would close the current one, which might not even be yours after another instance selected something else. No index, no close.',
  },
  {
    id: 'foreign-tab',
    verdict: 'deny',
    call: 'browser_tabs close',
    rule: 'Denied while any foreign tab exists',
    why: 'The MCP tab index does not map onto a CDP target and close takes no target ID, so there is no way to point at one specific tab and prove it is yours. A close is allowed only when every live tab is claimed by this session (counted per URL) or inert. Then, whichever tab goes, it was ours.',
  },
  {
    id: 'ttl-expiry',
    verdict: 'allow',
    call: 'tool.execute.before',
    rule: 'Claims persist, then expire after 15 min',
    why: 'Claims are written to disk, so a restarted session still knows its tabs. They expire after BROWSER_GUARD_TTL_MS (15 minutes by default) and the tab counts as unowned again. Expiry moves a claim toward foreign, never toward trusted, because a stale claim must not be the reason a tab gets closed.',
  },
  {
    id: 'resume-select',
    verdict: 'allow',
    call: 'browser_tabs select',
    rule: 'Select rebinds after a crash',
    why: 'A fresh MCP client adopts the first tab it finds as current. That is usually the seed blank tab, sometimes somebody else\'s real work. Listing tabs and selecting yours claims that tab from its (current) line in the output, and your persisted claims rehydrate. Listing alone never claims anything.',
  },
  {
    id: 'inert-tabs',
    verdict: 'allow',
    call: 'browser_tabs close',
    rule: 'Blank tabs are ignored',
    why: 'Chrome keeps one seed about:blank open that no session ever claims. Counting it as foreign would block every close forever and make the guard useless on day one.',
  },
  {
    id: 'fail-closed',
    verdict: 'deny',
    call: 'browser_tabs close',
    rule: 'Fails closed',
    why: 'When CDP cannot be reached the live tabs cannot be enumerated, so nothing about ownership can be proven. The guard denies. Restart the browser with ~/bin/chrome-cdp-profile rather than treating an unreachable browser as an empty one.',
  },
  {
    id: 'own-tab',
    verdict: 'allow',
    call: 'browser_tabs close',
    rule: 'Own tabs are closable',
    why: 'If every live tab is claimed by this session, with claim counts covering duplicate URLs, then any tab the index resolves to is ours. That is the one case where closing is safe by definition.',
  },
]
