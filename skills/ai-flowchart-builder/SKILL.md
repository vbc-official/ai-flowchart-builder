---
name: ai-flowchart-builder
description: >
  Design process flowcharts, swimlane diagrams, and decision trees in Mermaid or ASCII.
  Thiết kế lưu đồ quy trình, sơ đồ phân luồng (swimlane) và cây quyết định chuẩn xác.
metadata:
  title: "AI Flowchart Builder"
  group: "Global Bilingual"
  target_users: "Analysts, Developers, Ops / Chuyên viên quy trình, Lập trình viên"
  menu_categories:
    - "Design"
    - "Development"
    - "Automation"
  version: "1.0.0"
---

# AI Flowchart Builder

Design unambiguous process flowcharts, cross-team swimlane diagrams, and decision trees using standard flowchart notation in Mermaid (`flowchart TD`/`LR`) or clean ASCII.
Thiết kế lưu đồ quy trình rõ ràng, sơ đồ phân luồng theo vai trò (swimlane) và cây quyết định bằng ký hiệu chuẩn trong Mermaid (`flowchart TD`/`LR`) hoặc ASCII.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

- **Chuẩn hóa quy trình / SOP & business workflow**: Documenting approvals, onboarding, refund handling, or operational pipelines.
- **Luồng kỹ thuật / System & API logic**: Visualizing authentication flows, retry/fallback logic, webhook pipelines, or state transitions.
- **Sơ đồ phân luồng / Swimlane diagrams**: Clarifying handoffs across departments (e.g., Sales -> Finance -> Ops) using Mermaid `subgraph`.
- **Cây quyết định / Troubleshooting & triage trees**: Mapping multi-condition routing (`Yes/No`, `Pass/Fail`, `Timeout`).
- **Không dùng khi / Out of scope**: Unordered brainstorming hierarchies (use a mind map skill) or time-axis sequence calls requiring lifelines (use `sequenceDiagram`).

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

| Input / Đầu vào | Purpose / Mục đích | Smart Default / Mặc định thông minh |
| :--- | :--- | :--- |
| Process Goal / Mục tiêu quy trình | Start trigger and final end state | Trigger: Request Submitted; End: Completed / Rejected |
| Direction / Hướng hiển thị | `TD` (top-down) or `LR` (left-right) | `flowchart TD` for decisions; `LR` for linear pipelines |
| Actors / Vai trò tham gia | Roles for swimlane subgraphs | Single lane unless 2+ distinct teams interact |
| Exception Paths / Luồng ngoại lệ | Error, timeout, or rejection branches | Always include at least 1 failure/fallback path |
| Output Format / Định dạng | Mermaid code, ASCII, or both | Mermaid `flowchart` + concise step table |

- **Shape Standard Rule**: Use distinct Mermaid shapes consistently: `([Start/End])` stadium, `[Process]` rectangle, `{Decision?}` diamond, `[/Input or Output/]` parallelogram, `[(Database)]` cylinder.

### Mermaid Flowchart Notation Reference (Bảng ký hiệu Mermaid chuẩn)

| Element / Thành phần | Mermaid Syntax | Usage / Cách dùng |
| :--- | :--- | :--- |
| **Start / End** | `ID(["Label"])` | Entry trigger and terminal states |
| **Process Step** | `ID["Verb + Object"]` | Atomic action or computation |
| **Decision Gate** | `ID{"Question?"}` | Binary or multi-way branching |
| **Input / Output** | `ID[/"Document / Data"/]` | User input, form, or exported file |
| **Data Store** | `ID[("Database / Queue")]` | Persistent read/write or message queue |
| **Swimlane** | `subgraph LANE["Role"] ... end` | Group steps owned by one team/system |

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Identify Trigger & Terminal States (Xác định điểm bắt đầu & kết thúc)**:
   - Define exact entry condition and all valid exit states (Success, Rejected, Escalated, Timed Out).
2. **List Sequential Steps & Decision Gates (Liệt kê bước xử lý & điểm rẽ nhánh)**:
   - Convert narrative text into atomic actions (Verb + Object) and binary/multi-way questions.
   - Ensure every decision diamond has labeled outgoing edges (`|Yes|`, `|No|`, `|Retry < 3|`).
3. **Group by Swimlanes if Multi-Actor (Phân luồng theo vai trò nếu có nhiều bên)**:
   - Wrap role-specific nodes inside `subgraph RoleName` blocks so handoffs are visually obvious.
4. **Map Exception, Retry & Fallback Paths (Bổ sung luồng lỗi, thử lại & dự phòng)**:
   - Check every external call, approval, or validation step for what happens on failure or timeout.
   - Prevent infinite loops by adding explicit retry limits or escalation exits.
5. **Validate Mermaid Syntax (Kiểm tra cú pháp Mermaid)**:
   - Use alphanumeric node IDs (`A1`, `DEC_AUTH`, `END_OK`).
   - Quote labels containing spaces, punctuation, parentheses, or Vietnamese diacritics: `A["Kiểm tra hồ sơ (Step 1)"]`.
   - Avoid reserved words (`end`, `subgraph`, `class`) as bare node IDs.
6. **Summarize Handoffs & Edge Cases (Tóm tắt điểm chuyển giao & ngoại lệ)**:
   - Provide a short legend of decision rules and SLA/escalation notes below the diagram.
   - If the user's environment does not render Mermaid, offer a clean ASCII box-and-arrow equivalent on request.

### Common Edge-Case Checklist (Danh sách ngoại lệ cần kiểm tra)
- Invalid or missing input (validation rejection path).
- External API/service timeout or rate limit (retry with cap + fallback).
- Approval SLA breach (escalation or auto-cancel path).

## Cấu trúc đầu ra (Output Deliverable Blueprint)

1. **Flow Summary (Tóm tắt luồng xử lý)**:
   - Entry Trigger, Actors/Swimlanes, and all Terminal States (Success, Rejection, Escalation).
   - Brief scope note explaining what is intentionally excluded from this diagram.
2. **Mermaid Flowchart (Mã lưu đồ Mermaid)**:
   - Ready-to-render `flowchart TD` or `flowchart LR` code block using standard shapes.
   - Clean ASCII box-and-arrow fallback provided when requested or for plain-text docs.
3. **Decision & Exception Table (Bảng quy tắc rẽ nhánh & ngoại lệ)**:
   - Columns: `Decision Node` | `Condition` | `Next Step` | `Fallback / SLA`.
   - Lists every retry cap, timeout threshold, and escalation owner.
4. **Handoff & Maintenance Notes (Ghi chú bàn giao & bảo trì)**:
   - Highlights cross-team bottlenecks or single points of failure spotted in the flow.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

- [ ] **Standard Shapes Used**: Start/End `([...])`, Process `[...]`, Decision `{...}` applied consistently.
- [ ] **No Dead-End Nodes**: Every non-terminal node leads to a next step or terminal state.
- [ ] **Labeled Decision Edges**: Every branch leaving `{...}` has an explicit condition label.
- [ ] **Exception Coverage**: Failure, rejection, or timeout paths are explicitly modeled.
- [ ] **Syntax-Safe Labels**: All Vietnamese/special-character labels are wrapped in double quotes `"..."`.
- [ ] **Templates Verified**: Diagram patterns align with [references/templates.md](./references/templates.md).
