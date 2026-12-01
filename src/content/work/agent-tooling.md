---
title: Agent tooling and Caddie
summary: A public plugin of skills, agents, and hooks for Claude Code, Codex, and OpenCode, plus Claude Code skills and hooks for an A/B-testing team and a published MCP server.
description: Caddie, a public plugin of skills, agents, and hooks for Claude Code, Codex, and OpenCode, plus team skills and hooks and a published MCP server.
role: Open source
order: 4
metrics:
  - label: Agent hosts supported
    after: '3'
  - label: Auto-triggering team skills
    after: '10'
  - label: Violations blocked by one hook
    after: '12'
  - label: Path-scoped rule files
    after: '12'
link:
  href: https://github.com/ryanzigler/caddie
  label: Caddie on GitHub
stack:
  - Claude Code
  - Codex
  - OpenCode
  - MCP SDK
  - Node.js
  - Bash
  - Python
---

Caddie is a public plugin of engineering skills, agents, and hooks for Claude Code, Codex, and OpenCode. It is one shared `skills/` tree packaged three ways (a Claude Code plugin marketplace, a Codex plugin manifest, and an OpenCode plugin package), so each host installs it through its own plugin system.

The skills cover type-system discipline, TypeScript practices, pnpm workspace packaging, changeset releases, bug diagnosis, blast-radius analysis, code review, TDD, and plan execution. Shared git, lint-suppression, and JS/TS style guards are bridged to each host's tool hooks with Bash and `jq`. A Python test suite covers it. An OpenCode smoke test also packs the working copy, installs it with `opencode plugin add`, and checks discovery, invocation policy, and the guards in disposable sessions.

I built the same kind of tooling for an A/B-testing team. I turned the team's tribal knowledge into 10 auto-triggering Claude Code skills and wrote 12 path-scoped rule files that load coding standards based on the file being touched. I deliberately kept deterministic checks apart from judgment calls. A `PreToolUse` hook blocks an edit on any of 12 grep-detectable violations (e.g., an `any` type or a banned DOM API), and the skills handle the checks that need judgment. A weekly scheduled task mines archived session transcripts for corrections and repeated mistakes and writes proposals; the approved ones are applied back into the skills and rules.

I also published an MCP server for AI-assisted development, built on the MCP SDK.
