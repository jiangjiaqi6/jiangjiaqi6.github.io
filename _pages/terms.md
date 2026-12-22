---
permalink: /terms/
title: "Privacy and analytics"
modified: 2026-12-22
share: false
comments: false
---

## Website access logs

I use visit statistics to understand which pages and papers readers find useful. When you open a page, my site automatically sends a request to a Cloudflare Worker. I record your IP address, the time, approximate country or region, page category, and a broad referral category such as Google Scholar or GitHub. I keep full IP addresses in the active database for seven days. The database excludes full referring URLs, search terms, and URL query strings.

By default, clicks on paper titles contribute only to aggregate counts. If you explicitly turn on analytics or previously selected **Allow**, I also record the paper identifier with each click in the seven-day log.

## Your choice

Use **Turn off analytics** in the footer to stop future analytics requests in this browser. You can turn them back on there. I honor previous **Decline** choices, Global Privacy Control, and Do Not Track. If a browser privacy signal disables analytics, the site hides the toggle. Changing this setting does not affect access to the site or erase earlier records.

Your browser stores your choice locally when you use the toggle. These analytics do not assign a tracking identifier. Clearing site data resets this browser preference.

## Access and retention

Only I can sign in to the dashboard. The Cloudflare D1 database keeps detailed events for seven days, with expired rows cleared hourly. I keep regional, page, referral, and paper totals for 30 days and daily counts without IP addresses for longer-term trends. [Cloudflare's backup recovery window](https://developers.cloudflare.com/d1/reference/time-travel/) may extend beyond the deletion of a record from the active database.

The site is hosted on [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages), which records IP addresses for security independently of this choice. External links and services follow their own privacy policies. See [Cloudflare's privacy policy](https://www.cloudflare.com/privacypolicy/) and [GitHub's privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) for details.

For questions about this site, contact [Jiaqi Jiang](https://github.com/jiangjiaqi6).
