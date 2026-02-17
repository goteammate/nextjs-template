---
name: project-setup
description: Interactive project setup for new repos using the nextjs-template. Detects placeholder text in project.mdc, asks about the project, selects dashboard layout, recommends skills, and configures the project. Trigger automatically when project.mdc contains "[Project Name]".
---

# Project Setup Skill

Interactive onboarding for new projects created from the nextjs-template. Guides users through configuring their project and selecting a dashboard layout.

## Trigger Condition

This skill triggers automatically when:
- `project.mdc` contains the placeholder `[Project Name]`

Or when the user explicitly asks to set up their project.

---

## Phase 1: Detection & Welcome

### Check for New Project

Read `.cursor/rules/project.mdc` and check for placeholder text `[Project Name]`.

If placeholders exist, proceed with setup. If project appears configured, ask:
> "Your project.mdc appears to be configured. Would you like to reconfigure it?"

### Welcome Message

```
Welcome to your new project!

Let's get you set up. I'll ask a few questions about what you're building,
then help you pick a dashboard layout and recommend skills to import.

This takes about 2 minutes.
```

---

## Phase 2: Gather Project Info

Ask these questions using the AskQuestion tool:

**1. Project Name**
> What's the name of your project?

**2. Description**
> In one sentence, what are you building?

**3. Dashboard Style**
> Which dashboard layout do you want to start with?
- SaaS Admin (sidebar nav, user management, billing pages)
- Analytics (charts, metrics, data tables)
- E-commerce (products, orders, inventory)
- Minimal Shell (just auth + empty dashboard skeleton)

**4. Authentication**
> How will you handle auth?
- Better Auth
- NextAuth
- External auth service
- None needed yet

**5. State Management**
> How will you manage frontend state?
- Tanstack Query + Zustand
- Zustand only
- React state only

**6. Backend**
> Will this connect to a backend API?
- Yes, NestJS (our nestjs-template)
- Yes, other backend
- No, frontend only

---

## Phase 3: Configure Dashboard

Based on dashboard selection, activate the chosen layout:

### Activation Steps

1. Copy `src/components/dashboard/{selected}/` components to `src/components/dashboard/active/`
2. Update `src/app/(dashboard)/layout.tsx` to import from `active/`
3. Remove unused dashboard variant folders (keep selected + active)

### Dashboard Files

Each variant provides:
- `shell.tsx` — Main layout wrapper (sidebar + header + content area)
- `sidebar-nav.tsx` — Navigation items and structure
- `header.tsx` — Top bar with search, user menu, breadcrumbs

---

## Phase 4: Recommend Skills

Based on answers, recommend skills from the cursor-skills repo.

### Skill Recommendation Matrix

| Tech Choice | Recommended Skills |
|-------------|-------------------|
| Any project | `feature-build`, `ui-shadcn-studio`, `ui-design-system` |
| Better Auth | `auth-better-auth` |
| NestJS backend | `nestjs`, `db-prisma`, `api-rest` |
| Railway deploy | `infra-railway` |
| Tanstack + Zustand | `state-tanstack` |
| PostHog analytics | `tools-posthog` |

### Present Recommendations

```markdown
## Recommended Skills

Based on your stack, I recommend importing these skills:

**Core (always useful):**
- `feature-build` — Complete feature development lifecycle
- `ui-shadcn-studio` — shadcn/studio components and MCP integration
- `ui-design-system` — Design principles and style guide

**For your stack:**
- [stack-specific recommendations]

### How to Import Skills

1. Open Cursor Settings (Cmd+Shift+J)
2. Go to the **Rules** tab
3. Click **Add Rule** → **Remote Rule (GitHub)**
4. Enter: `https://github.com/aussiegingersnap/cursor-skills`
5. Select the skills you want to import
```

---

## Phase 5: Update project.mdc

Replace placeholders with gathered info:

- `[Project Name]` → actual project name
- `[One-line description]` → actual description
- Tech stack fields → actual choices
- Add any project-specific constraints

### Confirm Before Writing

> I'll update your project.mdc with this configuration. Here's a preview:
>
> [Show key fields]
>
> Does this look correct?

---

## Phase 6: Finalize

### Update Files

1. **Update project.mdc** with gathered configuration
2. **Update TASKS.md** with initial sprint items based on project type
3. **Update README.md** with project name and description

### Completion Message

```markdown
## Setup Complete!

Your project is configured with:
- **Project**: {Name}
- **Dashboard**: {Selected layout}
- **Stack**: {Summary}
- **Skills**: {Count} recommended (import via Cursor Settings)

### Next Steps

1. Import recommended skills via Cursor Settings (Cmd+Shift+J → Rules)
2. Configure your `.env.local` based on `.env.example`
3. Run `npm run dev` to start the dev server
4. Start building! Use `/feature-build` to work on tasks
```

---

## Quick Setup Flow

For users who want fast setup:

1. "What's your project name and one-line description?"
2. "Which dashboard? (SaaS / Analytics / E-commerce / Minimal)"
3. Generate config with defaults
4. List recommended skills
5. Done
