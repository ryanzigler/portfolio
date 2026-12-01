---
layout: home
title: Ryan Zigler · Staff Engineer
description: Ryan Zigler is a Staff Engineer who builds web platforms, developer tooling, and AI applications.
eyebrow: Ryan Zigler — Staff Engineer, front-end platforms
headline: Fast by
headlineAccent: default.
lede: I lead rebuilds of big, global, multilingual sites and build the tooling that keeps them fast long after launch.
featured: multilingual-site-rebuilds
timeline:
  caption: Mobile load, global rebuild, measured with Lighthouse
work:
  title: Work
about:
  title: About
how:
  title: This site can't get slower.
  intro: 'Every pull request runs lint, type checks, a build, and Lighthouse with mobile emulation. A score under 100 in any category fails the job. The site ships no client JavaScript, so everything that moves is CSS:'
  sourceLabel: read the source ↗
  techniques:
    - effect: The before/after toggle
      technique: radio inputs and :has()
    - effect: Timeline bars growing as they scroll into view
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

I'm a Staff Engineer at Cro Metrics. I joined in 2021 as an Experiment Engineer building client-side A/B tests, and the work since has been full site rebuilds, CMS architecture, internal tooling, and AI-assisted tools.

I've led teams of 5–7 engineers on full rebuilds of global, multilingual sites, and I'm also the person the rest of the org escalates hard debugging and architecture questions to.
