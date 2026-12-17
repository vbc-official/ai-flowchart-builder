import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-flowchart-builder",
  "title": "AI Flowchart Builder - Design process flowcharts, swimlane diagrams, and decision trees in Mermaid or ASCII | Thiết kế lưu đồ quy trình, sơ đồ phân luồng và cây quyết định",
  "description": "Design process flowcharts, swimlane diagrams, and decision trees in Mermaid or ASCII. Thiết kế lưu đồ quy trình, sơ đồ phân luồng và cây quyết định. Target: Analysts, Developers, Ops / Chuyên viên quy trình, Lập trình viên.",
  "prompts": [
    "Chuẩn hóa quy trình / SOP & business workflow: Documenting approvals, onboarding, refund handling, or operational pipelines",
    "Luồng kỹ thuật / System & API logic: Visualizing authentication flows, retry/fallback logic, webhook pipelines, or state transitions",
    "Sơ đồ phân luồng / Swimlane diagrams: Clarifying handoffs across departments (e.g., Sales -> Finance -> Ops) using Mermaid subgraph"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
