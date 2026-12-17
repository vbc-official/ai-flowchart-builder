#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
