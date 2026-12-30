# Experiment 10 — GitHub Submission & Repository Hygiene

## Aim
Publish the Express + MongoDB project (and complete FSD Workshop-I experiments) cleanly to GitHub with proper documentation, `.gitignore` rules, clean folder structure, and secure secret handling.

## Technologies Used
- Git
- GitHub
- Markdown

## Folder Structure
```text
Experiment-10-GitHub-Submission/
└── README.md
```

## Verification Checklist

| Requirement | Status | Details |
| --- | --- | --- |
| Clean modular folder structure | Complete | Each experiment (`01`–`12`) is isolated in its own directory |
| Root `.gitignore` configured | Complete | Excludes `node_modules/`, `.env`, `dist/`, `build/`, logs, and OS/editor files |
| No secrets committed | Complete | Only `.env.example` templates are tracked; real `.env` files are ignored |
| Comprehensive `README.md` | Complete | Present at the Workshop root and inside every experiment folder |
| Express + MongoDB REST API included | Complete | See [`Experiment-09-Student-REST-API`](../Experiment-09-Student-REST-API/README.md) |
| Progressive Conventional Commits | Complete | Commits follow `feat:`, `test:`, `docs:`, `style:`, and `chore:` prefixes |
| Pushed to GitHub remote | Verified at submission | `https://github.com/ConnectRajnishKumar/Backend_FSD_semIII.git` |

## Standard Git Submission Workflow
```bash
# 1. Inspect working tree and ensure no secrets are staged
git status
git diff --staged

# 2. Stage only intended files
git add <file-or-folder>

# 3. Write a descriptive Conventional Commit message
git commit -m "feat(exp-09): add student REST API routes"

# 4. Push safely to GitHub (never force-push shared history)
git push origin main

# 5. Verify remote commit count and branch tracking
git log --oneline -n 10
git rev-list --count HEAD
```

## Important Concepts Learned
- Keeping repositories clean by ignoring `node_modules/`, build artifacts, and `.env` secrets
- Writing reproducible READMEs with prerequisites, installation, commands, and expected output
- Structuring atomic commits that tell a clear engineering story
- Safe GitHub collaboration (reviewing staged diffs, avoiding force pushes)
