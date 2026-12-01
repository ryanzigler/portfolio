---
title: Shared tooling monorepo
summary: An internal Turborepo and pnpm monorepo with a compile engine, a CLI, a VS Code extension, lint plugins, and shared configs.
description: An internal tooling monorepo of 13 TypeScript packages, versioned and published to GitHub Packages with Changesets.
role: 'Architect and #2 contributor'
order: 2
metrics:
  - label: Packages
    after: '13'
  - label: Lines of TypeScript
    after: ~64,000
  - label: Vitest suites
    after: '154'
  - label: My commits
    after: ~958
stack:
  - TypeScript
  - Turborepo
  - pnpm
  - Changesets
  - esbuild
  - Babel
  - Biome
  - ESLint
  - Vitest
  - GitHub Actions
---

The company's entire client-side A/B experimentation platform runs on an internal tooling monorepo. It is about 64,000 lines of TypeScript across 13 packages. I architected it and still maintain it, and I'm the #2 contributor by commit volume (~958 commits).

The largest package is the compilation engine. It bundles and transpiles experiments with esbuild and Babel, runs a CSS pipeline (PostCSS, Tailwind, Sass, CSS Modules, cssnano), and validates its commands with Zod schemas. The CLI bundles a local dev server (Express and Socket.IO) into the binary. A VS Code and Cursor extension embeds an MCP server that exposes compile, sync, and push tools to AI agents. A set of CI binaries handles automated sync, cleanup, and reporting.

I also wrote a custom ESLint plugin and a matching Biome GritQL plugin that implement the same rule in both linters, and published the shared ESLint, Prettier, and TypeScript configs that every project consumes.

The repo runs on pnpm workspaces and Turborepo, with cached, dependency-aware build, test, and typecheck pipelines. Changesets and a GitHub Actions release workflow version and publish the packages to GitHub Packages; there are no manual pushes to main. Unit and integration tests run in 154 Vitest suites.
