---
layout: home
title: Ryan Zigler · Staff Engineer
description: Ryan Zigler is a Staff Engineer who leads multilingual site rebuilds, builds developer tooling, and ships AI applications and agent tooling.
eyebrow: Ryan Zigler — Staff Engineer
headline: Sites, tools,
headlineAccent: and agents.
lede: I lead rebuilds of large, multilingual websites, build the tooling other engineers work in, and ship AI applications and agent tooling.
featured: multilingual-site-rebuilds
work:
  title: Work
about:
  title: About
how:
  title: How this site is built.
  intro: 'Every pull request runs lint, type checks, a build, and Lighthouse with mobile emulation. A score under 100 in any category fails the job. The site ships no client JavaScript, so everything that moves is CSS:'
  sourceLabel: read the source ↗
  techniques:
    - effect: The before/after toggle on the rebuild case study
      technique: radio inputs and :has()
    - effect: Load-time bars growing as they scroll into view
      technique: timeline-trigger and animation-trigger
    - effect: Card titles morphing into case study headings
      technique: cross-document view transitions
    - effect: Metric definitions on LCP, TBT and CLS
      technique: popover placed with anchor positioning
    - effect: The featured card border on hover
      technique: conic-gradient driven by an @property angle
  ciSteps:
    - command: pnpm check:ci
      detail: Biome and ESLint
    - command: pnpm check-types
      detail: astro check
    - command: pnpm build
      detail: static, no client JS
    - command: pnpm lighthouse
      detail: every category = 100
---

I'm a Staff Engineer at Cro Metrics. I joined in 2021 as an Experiment Engineer building client-side A/B tests and moved up through Senior and Lead to Staff. My work now is full site rebuilds, CMS architecture, internal tooling, and AI tools.

I've led teams of 5–7 engineers on rebuilds of global, multilingual sites. I review code across the engineering team, and I'm the person the rest of the org brings hard debugging and architecture questions to.
