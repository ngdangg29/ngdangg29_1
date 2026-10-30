# ngdangg29_q
## Plugins

| Plugin | Repo | Cài đặt |
|---|---|---|
| Ponytail | https://github.com/DietrichGebert/ponytail | Claude Code plugin `ponytail@ponytail` (khai báo trong `.claude/settings.json`) |
| Agent Skills | https://github.com/addyosmani/agent-skills | Claude Code plugin `agent-skills@addy-agent-skills` (khai báo trong `.claude/settings.json`) |
| Graphify | https://github.com/Graphify-Labs/graphify | Skill `.claude/skills/graphify` + hooks; CLI: `uv tool install graphifyy` |
| OmniRoute | https://github.com/diegosouzapw/OmniRoute | `npm install -g omniroute`, chạy `omniroute` (http://localhost:20128) |

Khi mở repo bằng Claude Code, Ponytail và Agent Skills sẽ được đề nghị cài tự động. Để cài đủ cả 4 trên máy mới:

```bash
./scripts/install-plugins.sh
```
