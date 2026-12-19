# Persistent execution rules

- Keep the active user goal open until its requested deliverables are actually done. A progress note, inventory row, successful shell command, or incomplete checkpoint is not completion.
- After context compaction or a new session, read `PROJECT_STATE.md`, `PROGRESS.md`, `BACKLOG.json`, `DECISIONS.md`, and the specified discovery audit first. Resume from the recorded next action without repeating finished audits.
- For multi-step work, checkpoint meaningful changes in the progress files and continue to the next independent actionable item in the same session.
- Report actual blockers precisely. Do not call unfinished work complete or stop only because a milestone has been reached.
- Validate deliverables with relevant checks before reporting completion. Distinguish catalogued, reviewed, implemented, registered, MCP-discoverable, and tested counts.
- Do not modify `~/.codex/config.toml` or other user-level settings without explicit approval and a backup. Do not invent unsupported configuration keys or claim access to hidden runtime/context state.
- Preserve the homepage, navbar, logo, footer and Velocity-1 while expanding the component library, blocks, registry and MCP metadata.
- Use original independent implementations when restricted premium behavior is suitable for inclusion; do not reuse restricted source code.
- This workspace has no `.git` directory. Do not report Git diff/status as available unless that changes.
