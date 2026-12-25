# Persistent execution rules

- When resuming tracked work after a new session or compaction, use the latest relevant checkpoint in `PROJECT_STATE.md` or `PROGRESS.md`. Consult relevant sections of `BACKLOG.json`, `DECISIONS.md`, and the referenced discovery audit only as needed. Skip this for standalone requests.
- Resume the recorded next action only if it serves the current request. Complete all requested deliverables and report specific blockers. Leave unrelated backlog items for separate requests.
- For tracked multi-step work, batch meaningful progress updates at milestones or handoff. Update only affected records. Skip bookkeeping for standalone edits unless they change tracked status.
- When reporting library coverage, distinguish catalogued, reviewed, implemented, registered, MCP-discoverable, and tested counts. Use verified counts and flag unknowns.

- Do not modify `~/.codex/config.toml` or other user-level settings without explicit approval and a backup. Do not invent unsupported configuration keys or claim access to hidden runtime/context state.
- Preserve the homepage, navbar, logo, footer and Velocity-1 while expanding the component library, blocks, registry and MCP metadata.
- Use original independent implementations when restricted premium behavior is suitable for inclusion; do not reuse restricted source code.
- This workspace has no `.git` directory. Do not report Git diff/status as available unless that changes.
