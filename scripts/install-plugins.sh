#!/usr/bin/env bash
# Install the 4 plugins used by this project: Ponytail, Agent Skills, Graphify, OmniRoute.
set -euo pipefail
cd "$(dirname "$0")/.."

# Ponytail + Agent Skills: Claude Code plugins, installed for the user (all projects)
claude plugin marketplace add DietrichGebert/ponytail
claude plugin marketplace add addyosmani/agent-skills
claude plugin install ponytail@ponytail --scope user
claude plugin install agent-skills@addy-agent-skills --scope user

# Graphify: CLI + global skill (~/.claude/skills/graphify)
if command -v uv >/dev/null; then uv tool install graphifyy; else pipx install graphifyy; fi
graphify install

# OmniRoute: AI gateway (dashboard + API at http://localhost:20128)
npm install -g omniroute
echo "Done. Start OmniRoute with: omniroute"
echo "Optional MCP: claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream"

# Reply in Vietnamese in every project
node -e 'const f=require("os").homedir()+"/.claude/settings.json",fs=require("fs");const s=fs.existsSync(f)?JSON.parse(fs.readFileSync(f)):{};s.language="vietnamese";fs.writeFileSync(f,JSON.stringify(s,null,2)+"\n")'
