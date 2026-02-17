---
name: feature-build
description: Orchestrator skill for the complete feature development lifecycle. Coordinates phases — task selection, component design, build loop, analytics setup, and commit/documentation. Use when building any new feature or enhancement.
skill_type: orchestrator
---

# Feature Build Skill

Orchestrates the complete feature development lifecycle with clear phases, entry/exit criteria, and conversation loop patterns.

## Contract

**Inputs:**
- Feature request or task from TASKS.md
- Project with shadcn/studio components in `components/ui/`

**Outputs:**
- Working feature verified in browser
- TASKS.md and CHANGELOG.md updated
- Clean git commit(s) with conventional format

**Success Criteria:**
- [ ] All acceptance criteria pass in browser testing
- [ ] No console errors or build failures
- [ ] Documentation updated

## Phases

### Phase 1: Task Selection

1. Read TASKS.md — identify next unchecked item
2. Confirm scope with user
3. Define testable acceptance criteria

### Phase 2: Component Design

1. Check existing components in `/components/ui/`
2. Use shadcn/studio MCP (`/cui`, `/iui`) for new components
3. Show all states: default, hover, loading, success, error, disabled

### Phase 3: Build Loop

**Backend first** (if applicable):
- API integration with backend service
- State management setup

**Frontend integration:**
- Wire components to state and actions
- Browser test at each step

**Browser Testing:**
```
1. browser_navigate → load page
2. browser_snapshot → get elements
3. browser_click/type → interact
4. browser_snapshot → verify changes
```

### Phase 4: Build Verification

```bash
npm run build    # Must pass
npm run lint     # Fix errors
```

### Phase 5: Commit & Document

1. Update TASKS.md (move to Completed)
2. Update CHANGELOG.md
3. Provide commit commands:

```
### Done

**Summary**: [Brief description]

**Commits** (ohmyzsh):
gaa && gcmsg "feat(scope): description"
gp
```

## Loop Back Triggers

- Return to Phase 2 if component needs redesign
- Return to Phase 1 if scope is unclear
- Return to Phase 3 if build verification fails
