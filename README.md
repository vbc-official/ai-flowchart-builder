# AI Flowchart Builder

> **EN:** Design process flowcharts, swimlane diagrams, and decision trees in Mermaid or ASCII | **VI:** Thiết kế lưu đồ quy trình, sơ đồ phân luồng và cây quyết định
> **Target Users / Đối tượng:** Analysts, Developers, Ops / Chuyên viên quy trình, Lập trình viên | **Group:** Global Bilingual | **Categories:** `Design, Development, Automation`

Design process flowcharts, swimlane diagrams, and decision trees in Mermaid or ASCII. Thiết kế lưu đồ quy trình, sơ đồ phân luồng và cây quyết định.

---

## When to Use / Khi nào sử dụng

- **Chuẩn hóa quy trình / SOP & business workflow**: Documenting approvals, onboarding, refund handling, or operational pipelines.
- **Luồng kỹ thuật / System & API logic**: Visualizing authentication flows, retry/fallback logic, webhook pipelines, or state transitions.
- **Sơ đồ phân luồng / Swimlane diagrams**: Clarifying handoffs across departments (e.g., Sales -> Finance -> Ops) using Mermaid `subgraph`.
- **Cây quyết định / Troubleshooting & triage trees**: Mapping multi-condition routing (`Yes/No`, `Pass/Fail`, `Timeout`).
- **Không dùng khi / Out of scope**: Unordered brainstorming hierarchies (use a mind map skill) or time-axis sequence calls requiring lifelines (use `sequenceDiagram`).

## Workflow / Quy trình thực hiện

1. Common Edge-Case Checklist (Danh sách ngoại lệ cần kiểm tra)

## Inside This Skill / Tài liệu bên trong

- [skills/ai-flowchart-builder/SKILL.md](./skills/ai-flowchart-builder/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-flowchart-builder/references/templates.md](./skills/ai-flowchart-builder/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-flowchart-builder.git
```

### Antigravity (Plugin)
Copy `ai-flowchart-builder/` into your plugins directory / Chép thư mục `ai-flowchart-builder/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-flowchart-builder\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-flowchart-builder/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-flowchart-builder/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-flowchart-builder/SKILL.md` and bilingual templates in `skills/ai-flowchart-builder/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Chuẩn hóa quy trình / SOP & business workflow: Documenting approvals, onboarding, refund handling, or operational pipelines"*
- *"Luồng kỹ thuật / System & API logic: Visualizing authentication flows, retry/fallback logic, webhook pipelines, or state transitions"*
- *"Sơ đồ phân luồng / Swimlane diagrams: Clarifying handoffs across departments (e.g., Sales -> Finance -> Ops) using Mermaid subgraph"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
