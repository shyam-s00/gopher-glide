---
title: "How to Load Test .http Files (VS Code & JetBrains)"
description: "Run high-throughput load tests, capacity ceiling discovery, and regression checks directly from your existing VS Code REST Client and JetBrains HTTP Client .http files — with zero JavaScript or Python rewriting."
---

Most backend teams already keep `.http` or `.rest` files in their repositories for manual testing in **VS Code REST Client** or **JetBrains HTTP Client** (IntelliJ IDEA, GoLand, PyCharm, WebStorm, Rider).

Historically, the moment you wanted to load-test those exact endpoints, you had to abandon your `.http` files and rewrite everything in JavaScript (k6), Python (Locust), YAML (Artillery), or XML (JMeter).

**Gopher Glide (`gg`)** removes that rewrite step. It executes standard `.http` files directly at up to **30,000+ RPS** — from your terminal, inside VS Code or JetBrains, in CI, or through an AI coding agent.

---

## Step 1: Install `gg` (single binary, any backend)

`gg` sends standard HTTP traffic, so your backend can be written in Node.js, Python, Java, Kotlin, .NET, Rails, PHP, Rust, Elixir, or Go. Nothing is installed in your app.

```bash
# macOS / Linux (Homebrew)
brew install shyam-s00/tap/gg

# Or Docker
docker pull ghcr.io/shyam-s00/gopher-glide:latest
```

Prebuilt binaries for macOS, Linux, and Windows are also on [GitHub Releases](https://github.com/shyam-s00/gopher-glide/releases/latest).

If you prefer staying inside your editor, install the official plugin (it auto-downloads `gg` for you):
- [JetBrains Marketplace](https://plugins.jetbrains.com/plugin/30983-gopher-glide) (IntelliJ IDEA, GoLand, PyCharm, WebStorm, Rider, PhpStorm, RubyMine)
- [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=gopherglide.gg-plugin) / [Open VSX](https://open-vsx.org/extension/gopherglide/gg-plugin)

---

## Step 2: Point `gg` at your existing `.http` file

Take any standard `.http` file — single requests or multi-step journeys separated by `###`:

```http
### Health check
GET http://localhost:8080/health
Accept: application/json

### Create order
POST http://localhost:8080/orders
Content-Type: application/json

{
  "sku": "BOOK-42",
  "qty": 1
}
```

### Chaining stateful requests (auth tokens, IDs)

Need to log in first and reuse the returned token across subsequent requests? Add a `# @gg-export` comment — standard IDE HTTP clients safely ignore comments, while `gg` extracts the value per virtual actor and injects `{{token}}` into the next step:

```http
### Login
POST http://localhost:8080/login
Content-Type: application/json

{ "user": "tester", "pass": "secure" }

# @gg-export token = jsonpath: $.token

### Fetch profile
GET http://localhost:8080/profile
Authorization: Bearer {{token}}
```

---

## Step 3: Run a load test in one command

Pick any of the **21 built-in traffic profiles** (`smoke`, `load`, `stress`, `spike`, `soak`, `flash-sale`, and more) — no config file required:

```bash
# Quick smoke check
gg --http-file api.http --profile smoke

# Ramp up to 500 RPS for 1 minute
gg --http-file api.http --profile load --peak-rps 500 --duration 1m
```

You drop straight into the interactive Chaos TUI, where you can watch live RPS and p50/p95/p99 latency and nudge target load up or down with the `↑`/`↓` arrow keys.

---

## Step 4: Or let Autopilot find your capacity ceiling

Not sure what RPS your service can handle before p99 spikes? Run `find-ceiling`:

```bash
gg --http-file api.http \
  --autopilot find-ceiling \
  --max-p99 200ms \
  --max-rps 500 \
  --snap \
  --report mission.html
```

`gg` steps the rate up automatically, watches health on a fresh trailing window, drops a timeline marker the moment p99 or error rate breaches, backs off to the last healthy rate, confirms it holds, and writes a self-contained HTML (or Markdown) **Mission Report**. [Learn more about Autopilot &rarr;](/autopilot)

---

## Step 5: Run & steer right inside VS Code or JetBrains

With the official IDE plugins, you never need to leave your `.http` file:

1. Open any `.http` file in JetBrains or VS Code.
2. Click the **Run GG** gutter icon (JetBrains) or CodeLens / editor Play button (VS Code).
3. Pick a load profile (or `--autopilot find-ceiling`) and watch live RPS, latency percentiles, and stage progress update in the native run panel.
4. Use the **Live Control** buttons (`±5`, `±10`, `Reset`, `Drop Mark`, `Stop`) to steer load while your backend runs.

![Gopher Glide native run dashboard inside JetBrains showing live metrics, Live Control, and RPS chart](/assets/plugin-run-dashboard.png)

---

## Step 6: Catch payload & schema regressions in CI

Load tests shouldn't only tell you *when* p99 latency jumped — they should tell you *why*. Pass `--snap` to record a behavioral snapshot (latency, status codes, and inferred JSON response schemas), then compare runs locally or gate pull requests in CI:

```bash
# Record baseline on main
gg --http-file api.http --profile load --headless --reporter json --snap --snap-tag baseline

# Gate a PR against latency, error rate, schema drift, and unpaginated array bloat
gg snap assert baseline pr-123 --max-p99-delta 20% --max-array-bloat 30
```

See [Snapshots (gg snap)](/snap) and [CI & Containers](/ci) for GitHub Actions templates.

---

## How does `gg` compare to other `.http` load-testing options?

| Option | File format | Load shaping & concurrency | Best for |
|---|---|---|---|
| **Gopher Glide (`gg`)** | Standard `.http` files natively | 21 profiles, live steering, deterministic `find-ceiling` autopilot, 30k+ RPS, IDE plugins, semantic JSON diffing | Turning existing `.http` files into real load tests, capacity checks, and CI regression gates |
| **Hurl** | Custom `.hurl` syntax (`libcurl`) | Functional/integration assertions with `--repeat` / `--jobs` | End-to-end API functional testing and chained assertions |
| **Grafana k6** | Separate JavaScript files | Full programmable VU scenarios & distributed cloud/K8s | Large custom JS load suites or non-HTTP protocols ([full comparison](/compare/gg-vs-k6)) |
| **Artillery** | Separate YAML + JS hooks | Arrival-rate phases & plugins | Node.js teams already standardized on YAML test definitions |

Ready to try it on your own service? Continue to [Getting Started](/getting-started) or [IDE Plugins](/plugin).
