import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const required = ['AGENTS.md', 'PROJECT_STATE.md', 'PROGRESS.md', 'BACKLOG.json', 'DECISIONS.md'];
const errors = [];
for (const file of required) {
  if (!fs.existsSync(path.join(root, file))) errors.push(`Missing required memory file: ${file}`);
}
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
let backlog;
try { backlog = JSON.parse(read('BACKLOG.json')); }
catch (error) { errors.push(`BACKLOG.json is invalid JSON: ${error.message}`); }

const projectRegistry = JSON.parse(read('registry.json'));
const packageRegistry = JSON.parse(read('packages/velocity-ui-labs/registry.json'));
const packageEntries = packageRegistry.entries ?? [];
const componentNames = new Set((projectRegistry.items ?? []).map((item) => item.name));
const packageNames = new Set(packageEntries.map((entry) => entry.name ?? entry.id).filter(Boolean));

if (!Array.isArray(backlog?.tasks) || backlog.tasks.length === 0) errors.push('BACKLOG.json must contain at least one task.');
const ids = new Set();
for (const task of backlog?.tasks ?? []) {
  if (!task.id || ids.has(task.id)) errors.push(`Task id missing or duplicated: ${task.id ?? '(missing)'}`);
  ids.add(task.id);
  if (!task.title || !task.status || !task.next) errors.push(`Task ${task.id} needs title, status, and exact next action.`);
  for (const ref of task.registryRefs ?? []) {
    if (!componentNames.has(ref) && !packageNames.has(ref)) errors.push(`Task ${task.id} references absent registry item: ${ref}`);
  }
  for (const ref of task.expectedAbsentRegistryRefs ?? []) {
    if (componentNames.has(ref) || packageNames.has(ref)) errors.push(`Task ${task.id} says ${ref} is unregistered, but it exists in a registry.`);
  }
}

const state = read('PROJECT_STATE.md');
const progress = read('PROGRESS.md');
const instructions = read('AGENTS.md');
const decisions = read('DECISIONS.md');
if (!state.includes('Resume the component expansion')) errors.push('PROJECT_STATE.md does not state the active component expansion goal.');
if (!instructions.includes('After context compaction')) errors.push('AGENTS.md lacks the recovery-on-compaction instruction.');
if (!progress.includes('Next action:')) errors.push('PROGRESS.md must name the exact next action.');
if (!decisions.includes('Preserve `~/.codex/config.toml`')) errors.push('DECISIONS.md is missing the config-preservation decision.');

if (errors.length) {
  console.error(`Project memory validation failed (${errors.length}):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`Project memory validation passed: ${required.length} memory files, ${backlog.tasks.length} backlog tasks, ${componentNames.size} website registry items, ${packageEntries.length} package registry entries.`);
