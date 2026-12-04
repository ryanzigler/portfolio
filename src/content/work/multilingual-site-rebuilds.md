---
title: Multilingual site rebuilds
summary: Led three full website rebuilds, one on Strapi, one on Yext, and one with no CMS, two of them multilingual.
description: Three full website rebuilds (on Strapi, on Yext, and with no CMS), two of them multilingual, led as tech lead.
role: Tech lead, teams of 5–7
order: 1
metrics:
  - label: Lighthouse Performance
    term: Lighthouse Performance
    before: 22–31
    after: 97–98
  - label: LCP
    term: LCP
    unit: s
    before: 14.4
    after: 0.8
  - label: TBT
    term: TBT
    unit: ms
    before: 2100
    after: 100
  - label: CLS
    term: CLS
    after: '0'
timeline:
  caption: The Strapi rebuild, before and after, measured with Lighthouse
stack:
  - Astro
  - React
  - TypeScript
  - Tailwind CSS
  - i18next
  - Strapi
  - PostgreSQL
  - Meilisearch
  - Yext Pages
  - Playwright
---

I've led three full website rebuilds, two of them multilingual (7 languages on one, 11 locales on the other). Each one used a different content setup: Strapi, Yext, and no CMS at all.

## Corporate site on Strapi

The largest of the three is a corporate marketing site of 4,000+ pages across 7 languages. The frontend is Astro with React islands and Tailwind CSS v4, and it reads content from a Strapi 5 backend on PostgreSQL that I built and ran.

I modeled the content as pages assembled from an atomic-design component hierarchy, with dynamic zones so marketing teams can compose and update landing pages without waiting on engineering. Strapi lifecycle hooks invalidate caches when content changes and trigger CI pipelines, for example to rebuild redirects. Search runs on Meilisearch.

Measured with Lighthouse, Performance went from 22–31 to 97–98, LCP from 14.4s to 0.8s, and TBT from 2,100ms to 100ms, with CLS at 0. Accessibility reached 98–100 and SEO 100. CI builds had taken more than 30 minutes; I optimized the build pipeline and cut that by 77%, to 7 minutes.

## Location pages on Yext

A rebuild and redesign of a fitness chain's location pages for 100+ gyms, moved from Yext's legacy platform to React on Yext Pages, Yext's static site generator. It uses stream-based and static page templates, Yext's headless search for the locator, and reviews and nearby-location components. Content comes through the Yext Management and Content Delivery APIs.

## Marketing site and blog with no CMS

A marketing site and blog in 11 locales, built with Astro, React 19 with the React Compiler, and Tailwind CSS v4. Content lives in the repo as Astro content collections rather than in a CMS. Localization uses i18next (with astro-i18next and react-i18next), translation files organized by namespace, and localized routing. Testing runs on Playwright.
