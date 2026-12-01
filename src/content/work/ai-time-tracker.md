---
title: AI time tracker
summary: A desktop app that captures activity and uses LLM classification to map work to billable projects.
description: A Tauri desktop app that captures activity and uses LLM classification to map work to billable projects with 70%+ accuracy.
role: Designed and built
order: 3
metrics:
  - label: Manual time entry
    before: 15–30 min/day
    after: <5 min/day
  - label: Categorization accuracy
    after: 70%+
stack:
  - Tauri 2
  - Rust
  - React
  - SQLite
  - OAuth 2.0
  - PostHog
---

Logging time against billable projects was a manual job, and it took 15–30 minutes a day. I designed and built a desktop app that does most of that job automatically.

The app detects window and idle activity, then uses LLM-based classification to map that activity to billable projects and tasks. Classification sits behind a pluggable `AIProvider` trait, so it supports more than one AI provider.

It is built on Tauri 2, with a Rust backend and a React frontend. It lives in the system tray, starts with the machine, and keeps its data in a local SQLite database. It connects to Harvest, Google, and Jira over OAuth 2.0 (the Harvest and Google flows use a local callback server with CSRF state protection), and it keeps secrets in the macOS Keychain. Analytics go to PostHog through a custom Tauri plugin written in Rust.

Automatic categorization is 70%+ accurate, and manual time entry dropped from 15–30 minutes a day to under 5.
