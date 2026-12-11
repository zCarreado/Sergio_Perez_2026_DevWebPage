# Sergio_Perez_2026_DevWebPage

# Professional portfolio

Personal site built with Next.js and published on GitHub Pages. This file is a decision log: what I chose, why, and what it costs on GitHub's billing model. Nothing here is a tutorial.

## Versions

- Next.js 16.x, pinned to the latest patch at install time (16.4.6 as of Nov 2026). Next ships scheduled security releases roughly monthly, so the patch version is bumped, not frozen.
- React 19.2, the version Next 16 is built against.
- Node.js 24 LTS locally and in CI. Next 16 needs Node 20.9 or newer, so I took the current LTS line instead of the minimum.
- GitHub Actions: checkout@v4, setup-node@v4, configure-pages@v5, upload-pages-artifact@v3, deploy-pages@v4, pinned by major. Dependabot handles bumps.
- Runner: ubuntu-latest, nothing else.

## Decisions

**Public repository.** Pages is available on public repos under GitHub Free, while private repos need Pro, Team or Enterprise. A portfolio has nothing to hide, so public keeps the whole stack at $0 and also keeps Actions free (see below). The trade-off is that nothing sensitive can ever be committed, including phone numbers, ID documents and tokens.

**Static export, no server.** `output: 'export'` because Pages only serves files. That rules out API routes, server actions, middleware, ISR and the Next image optimizer, and I accepted that. Images use `unoptimized: true` and are compressed to WebP or AVIF before commit instead.

**Deploy with GitHub Actions, not from a branch.** Branch-based Pages builds are subject to a soft limit of 10 builds per hour, and that limit does not apply when you build and publish with your own workflow. Beyond that, Actions lets me build from source in CI, so the repo holds code and not generated `out/` output.

**Standard Linux runner only.** Standard GitHub-hosted runners are free in public repositories and for Pages. Larger runners are billed always, even on public repos and even with plan minutes left, because included minutes cannot be applied to them. Windows and macOS runners would burn minutes at 2x and 10x if the repo ever went private. Nothing in this build needs them.

**Small, boring caching.** Only the npm cache. Cache has its own allowance of 10 GB per repo, but artifact and cache storage is shared with Packages inside the plan's storage quota (500 MB on Free), so I don't keep artifacts I don't need.

**Stay far under Pages limits.** Published site max is 1 GB, recommended repo size is 1 GB, bandwidth has a soft cap of 100 GB per month, and a deployment times out at 10 minutes. My internal budget is a build under 50 MB. Video demos are linked from YouTube or Vimeo, not hosted in the repo, which protects both the size cap and the bandwidth cap.

**No commercial use of Pages.** GitHub's terms don't allow Pages as free hosting for a business or a site built mainly for transactions. A portfolio is fine, but it means no online store or paid product pages on this domain.

**No backend, so no form backend.** Contact is a mailto link plus LinkedIn and GitHub. If I add a real form later it goes to an external service, and that service's pricing gets evaluated separately from GitHub's.

**Fonts via next/font.** Self-hosted at build time. No third-party requests, no extra cost, and nothing to worry about with bandwidth beyond my own assets.

**Default github.io domain for now.** HTTPS is included at no cost. A custom domain is the only possible real expense, since GitHub doesn't sell domains, and if I add one the basePath goes empty.

**Watch the bill anyway.** There's nothing to pay today, but I check Billing and plans occasionally. If the repo ever turns private, the Free plan gives 2,000 Actions minutes per month (3,000 on Pro and Team, 50,000 on Enterprise Cloud), and with no payment method on file usage is simply blocked once the quota is gone rather than billed.

## Still open

- Repo name: `<user>.github.io` or a project repo. This decides basePath.
- Styling system.
- Contact form service, if any.
- Custom domain, if any.
