---
title: Agent tooling and Caddie
summary: Caddie, a public plugin of skills, agents, and hooks for Claude Code, Codex, and OpenCode, plus the Claude Code skills, hooks, and MCP server I built for an A/B-testing team.
description: Caddie, a public plugin of skills, agents, and hooks for Claude Code, Codex, and OpenCode, plus team skills, hooks, and an MCP server.
role: Author
order: 4
metrics:
  - label: Agent hosts supported
    after: '3'
  - label: Auto-triggering team skills
    after: '10'
  - label: Checks in one blocking hook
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

The skills cover type-system discipline, TypeScript practices, pnpm workspace packaging, changeset releases, bug diagnosis, blast-radius analysis, code review, TDD, and plan execution. Shared git, lint-suppression, and JS/TS style guards are bridged to each host's tool hooks with Bash and `jq`. A Python test suite covers the plugin, and an OpenCode smoke test also packs the working copy, installs it with `opencode plugin add`, and checks discovery, invocation policy, and the guards in disposable sessions.

At Cro Metrics I built the same kind of tooling for an A/B-testing team. I turned the team's tribal knowledge into 10 auto-triggering Claude Code skills and wrote 12 path-scoped rule files that load the right coding standards for the file being edited. Deterministic checks and judgment calls stay apart: a `PreToolUse` hook blocks any edit that adds one of 12 grep-detectable violations (an `any` type or a banned DOM API, for example), and the skills handle the checks that need judgment. A weekly scheduled task mines archived session transcripts for corrections and repeated mistakes and writes proposals, and the approved ones go back into the skills and rules.

I also wrote an MCP server for AI-assisted experiment authoring, built on the MCP SDK, with tools for creating experiments, styles, and documentation.
