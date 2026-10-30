#!/usr/bin/env bash
# Install the 4 plugins used by this project: Ponytail, Agent Skills, Graphify, OmniRoute.
set -euo pipefail
cd "$(dirname "$0")/.."

# Ponytail + Agent Skills: Claude Code plugins (also auto-offered via .claude/settings.json)
claude plugin marketplace add DietrichGebert/ponytail
claude plugin marketplace add addyosmani/agent-skills
claude plugin install ponytail@ponytail --scope project
claude plugin install agent-skills@addy-agent-skills --scope project

# Graphify: CLI + project skill (.claude/skills/graphify) + hooks
if command -v uv >/dev/null; then uv tool install graphifyy; else pipx install graphifyy; fi
graphify claude install --project

# OmniRoute: AI gateway (dashboard + API at http://localhost:20128)
npm install -g omniroute
echo "Done. Start OmniRoute with: omniroute"
echo "Optional MCP: claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream"
