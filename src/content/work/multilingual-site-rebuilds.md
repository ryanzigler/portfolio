---
title: Multilingual site rebuilds and performance
summary: Led teams of 5–7 engineers on full rebuilds of global sites spanning 4,000+ pages and 7–11 locales.
description: Full rebuilds of global, multilingual websites that took Lighthouse Performance from 22–31 to 97–98 and LCP from 14.4s to 0.8s.
role: Tech lead, teams of 5–7
order: 1
metrics:
  - label: Lighthouse Performance
    before: 22–31
    after: 97–98
  - label: LCP
    before: 14.4s
    after: 0.8s
  - label: TBT
    before: 2,100ms
    after: 100ms
  - label: CLS
    after: '0'
stack:
  - i18next
  - Smartling
  - Contentful
  - Sanity
  - Strapi
  - Yext
---

As a Staff Engineer, I led teams of 5–7 engineers on multiple full redesigns and rebuilds of global, multilingual websites. The sites spanned 4,000+ pages and 7–11 locales. The rebuilds drove improvements across UX, messaging, SEO, and performance through iterative experimentation.

Performance changed the most. Lighthouse Performance went from 22–31 to 97–98, LCP went from 14.4s to 0.8s, and TBT went from 2,100ms to 100ms, with CLS at 0. Accessibility scored 98–100 and SEO scored 100.

On one of the rebuilds, CI builds took 30+ minutes. I cut that by 77%, to 7 minutes, through build pipeline optimization.

On the full multi-locale sites (11 locales), localization runs through i18next (with astro-i18next and react-i18next), namespace-organized translation files, localized routing, and a Smartling translation pipeline.

I also designed the CMS and the reusable template systems. Marketing teams launch and update landing pages themselves rather than waiting on engineering, so they ship faster without an engineering bottleneck. I've built those systems on Contentful, Sanity, Strapi, and Yext.
