# Claude Code — Local Build

A locally runnable build of [Claude Code](https://claude.ai/code), Anthropic's agentic coding agent that runs in your terminal. This repository reconstructs the missing build configuration from a source-only extraction, making it possible to run Claude Code directly from source without the official installer.

## What This Is

Claude Code is an AI-powered coding assistant that:

- Understands your codebase and can edit files, run commands, and search across your project
- Works as an interactive terminal UI (TUI) with full keyboard navigation
- Supports MCP (Model Context Protocol) servers for extended tool integrations
- Integrates with Claude in Chrome, SSH remote sessions, and background jobs

This repo contains the full TypeScript/React source tree with all build tooling reconstructed — `package.json`, `tsconfig.json`, Bun config, dependency shims, and stubs for internal modules not present in the extraction.

## Requirements

- **[Bun](https://bun.sh)** ≥ 1.3.0 (runtime + package manager)
- **Node.js** ≥ 18 (checked at startup)
- **macOS / Linux** (Windows not tested)
- A valid **Anthropic API key** or **Claude subscription** (Pro/Max/Team/Enterprise)

## Quick Start

```bash
# 1. Install dependencies
bun install

# 2. Set up authentication (pick one)
export ANTHROPIC_API_KEY="sk-ant-..."          # API key (pay-per-use)
# OR
bun run login                                    # Interactive OAuth login

# 3. Run Claude Code
bun run start                                    # Interactive TUI
bun run start "Your prompt here"                 # One-shot prompt
bun run start -p "Explain this codebase"         # Print response and exit
```

## Commands

| Command | Description |
|---------|-------------|
| `bun run start` | Launch interactive TUI session |
| `bun run start "prompt"` | Start with an initial prompt |
| `bun run start -p "prompt"` | Print response and exit (non-interactive) |
| `bun run start -c` | Continue the most recent conversation |
| `bun run start -r` | Resume a previous session |
| `bun run start --help` | Show all CLI options |
| `bun run login` | Interactive OAuth login flow |

## Key CLI Flags

| Flag | Description |
|------|-------------|
| `-p, --print` | Print response and exit (useful for pipes) |
| `-c, --continue` | Continue last conversation |
| `-r, --resume` | Resume a session by ID |
| `--model <model>` | Specify model (e.g. `sonnet`, `opus`, `claude-sonnet-4-6`) |
| `--dangerously-skip-permissions` | Bypass all permission checks |
| `--mcp-config` | Load MCP server configurations |
| `--bare` | Minimal mode — skip hooks, LSP, auto-discovery |
| `--debug` | Enable debug logging |

## Architecture

```
entrypoints/cli.tsx       → CLI entry point (argument parsing, dispatch)
main.tsx                  → Core application logic and TUI bootstrap
ink/                      → Custom Ink (React TUI) renderer and components
components/               → React UI components (messages, diffs, shell)
tools/                    → Built-in tool definitions (Bash, Read, Edit, etc.)
services/                 → API clients, MCP, telemetry, compact, etc.
utils/                    → Shared utilities
bootstrap/                → Startup state and initialization
native-ts/                → Native module TypeScript bindings
```

### Reconstructed Build Config

The following were missing from the source extraction and have been rebuilt:

- **`package.json`** — 80+ dependencies identified from import analysis
- **`tsconfig.json`** — TypeScript config with `src/*` path alias
- **`bunfig.toml`** — Bun bundler config with `MACRO.*` compile-time constants
- **`bun-bundle` shim** — Runtime replacement for Bun's `bun:bundle` compile-time feature flags
- **`@ant/*` stubs** — Internal Anthropic packages (`claude-for-chrome-mcp`, `computer-use-mcp`, etc.)
- **~130 module stubs** — Feature-gated modules (daemon, SSH, bridge, workflows, etc.) that aren't needed for core functionality

## Authentication

Claude Code requires authentication to call the Anthropic API. Set up one of:

```bash
# API key (pay-per-use via Anthropic Console)
export ANTHROPIC_API_KEY="sk-ant-..."

# Or use the interactive OAuth flow
bun run start
# → Select "Claude account with subscription" at the login prompt
```

## Limitations

Since this is reconstructed from a source extraction (not the official build), some features are stubbed and unavailable:

- **Daemon mode**, **Bridge/Remote Control**, **SSH remote**
- **Workflows**, **Templates**, **Background sessions**
- **Computer use**, **Claude in Chrome**, **Web browser tool**
- **Skill search**, **Context collapse**, **Proactive suggestions**

Core functionality — the interactive REPL, file editing, bash execution, and API communication — works as expected.

## License

This is a reconstructed build of proprietary software by Anthropic. All rights belong to Anthropic, PBC.
