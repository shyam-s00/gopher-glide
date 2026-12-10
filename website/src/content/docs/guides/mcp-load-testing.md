---
title: "Open-Source MCP Server for API Load Testing"
description: "Give Claude Code, Cursor, VS Code Copilot, and JetBrains AI a free, local, MIT-licensed MCP server for load testing APIs from .http files — bounded by hard safety caps on RPS, duration, and target hosts."
---

Most MCP servers for load testing are thin wrappers around paid enterprise SaaS platforms — requiring cloud accounts, API keys, and hosted runners just to test a local endpoint.

**Gopher Glide (`gg mcp`)** is a **free, MIT-licensed, single-binary MCP server** that runs completely locally against your own services. In one command, your coding agent can validate a `.http` file, dry-run it, discover your API's capacity ceiling, steer live traffic, and diff snapshots for latency or payload regressions — all inside hard safety caps you control.

---

## Why use a local, leashed MCP server for load testing?

When an AI coding agent edits a backend handler, adds a database query, or refactors serialization, unit tests tell you it *compiles* — not whether it introduced an N+1 query, leaked an unpaginated array, or cut throughput in half.

With `gg mcp`, the verification loop happens right where the code lives:

1. **Zero cloud accounts or SaaS lock-in:** Runs locally as a standard stdio MCP server (or authenticated loopback HTTP).
2. **Reuses your `.http` files:** No generated boilerplate JavaScript files cluttering your repo.
3. **Hard safety leash the agent cannot bypass:** Enforce `--max-rps`, `--max-duration`, concurrency limits, and `--allow-host` at the process boundary — not via prompt instructions.
4. **Zero-token second-by-second steering:** Instead of burning LLM tokens polling every second, the agent can delegate live stepping and backoff to `gg`'s deterministic Go [Autopilot](/autopilot) (`find-ceiling` or `slo-guard`), or block cleanly on threshold wakeups with `get_live_telemetry(wait_s)`.

---

## One-command setup

Install `gg` (`v1.5+`):

```bash
brew install shyam-s00/tap/gg
```

Wire it into your project in one command:

```bash
gg mcp init                  # configures Claude Code, Cursor, VS Code Copilot & JetBrains
gg mcp init --ide claude     # or target a single IDE: claude | vscode | jetbrains
```

Or register directly in Claude Code with explicit safety caps:

```bash
claude mcp add gg -- gg mcp \
  --allow-host localhost:8080 \
  --max-rps 100 \
  --max-duration 5m
```

Full client snippets for Cursor, VS Code, JetBrains AI Assistant, and remote/containerized agents are in the [AI Agents (MCP) guide](/mcp).

---

## What your AI agent can do (11 MCP tools)

Ask your agent in plain English:

> *"Dry-run `checkout.http`, find the max RPS where p99 stays under 200ms, and check for regressions against our `baseline` snapshot."*

The agent drives the entire workflow using compact, context-friendly JSON tool responses:

| Phase | MCP Tools | What happens |
|---|---|---|
| **Author & verify** | `validate_http_file`, `run_journey_dry_run`, `generate_config` | Checks `.http` syntax with line numbers, runs each journey once with secrets redacted, verifies extracted variables |
| **Run & steer** | `start_simulation`, `get_live_telemetry`, `steer_traffic`, `stop_simulation` | Starts a profile or `find-ceiling` / `slo-guard` autopilot, waits for threshold wakeups without polling spam, nudges/pins RPS, drops timeline marks, stops cleanly |
| **Judge & report** | `snap_list`, `snap_capture`, `snap_diff`, `snap_assert` | Compares latency, error rates, JSON schema drift, and Array Bloat against a baseline, and writes a shareable HTML/Markdown report |

See schemas and example payloads for all 11 tools, 3 resources, and 3 built-in prompts in the [MCP Tool Reference](/mcp-tools).

---

## Built-in safety guardrails

Because load testing sends real HTTP traffic, `gg mcp` enforces boundaries in Go code before any request is sent:

- **Host allowlist (`--allow-host`):** Restrict traffic strictly to `localhost`, staging hostnames, or explicit `host:port` patterns.
- **Hard rate & time caps (`--max-rps`, `--max-duration`):** Any tool call asking above your cap is rejected.
- **Secret redaction:** `Authorization`, `Cookie`, API keys, and tokens are masked in `run_journey_dry_run` responses so credentials do not leak into LLM context windows.
- **Single-tenant & loopback defaults:** Stdio transport by default; HTTP mode refuses to bind beyond `127.0.0.1` without an explicit bearer token.
- **IDE isolation:** An agent cannot steer a run you manually started in JetBrains or VS Code unless you explicitly opt in.

---

## Local OSS MCP vs. hosted enterprise MCP servers

| Capability | Gopher Glide (`gg mcp`) | Hosted Load-Testing MCPs (Gatling Enterprise, BlazeMeter, OctoPerf) |
|---|---|---|
| **Cost & license** | Free, MIT open source | Requires paid/cloud account & API keys |
| **Works against `localhost`** | Yes, natively (zero tunnels) | Typically requires private agents or tunnels |
| **Setup time** | 30 seconds (`brew install` + `gg mcp init`) | Account provisioning, workspace IDs, API tokens |
| **Deterministic ceiling autopilot** | Built in (`find-ceiling` / `slo-guard`) | Varies by platform |
| **Best suited for** | Local dev loops, PR verification, staging APIs, self-hosted CI | Enterprise cloud load generation across global regions |

---

## Ready to connect your agent?

- Follow the step-by-step setup in [AI Agents (MCP)](/mcp).
- Explore all 11 tools in the [MCP Tool Reference](/mcp-tools).
- Prefer a built-in CLI/ACP agent using Gemini or local Ollama models? See [`gg autopilot`](/autopilot#ai-agents-gg-autopilot).
