# Project Setup & Installation (with NVIDIA Model in Copilot Chat)

Follow these steps to initialize the **k6 Performance Testing** workspace with **OpenSpec** and run it using the **NVIDIA Nemotron 3 Ultra (free)** model inside VS Code Copilot Chat.

## Prerequisites

- **Node.js** (v20.19.0 or higher)
- **Grafana k6** installed on your system (`k6 version`)
- **VS Code** with the **GitHub Copilot Chat** extension enabled and **NVIDIA: Nemotron 3 Ultra (free)** available in the model selector

## Step-by-Step Installation

1. **Create and initialize the project directory:**
   ```bash
   mkdir k6-perf-tests
   cd k6-perf-tests
   npm init -y
   ```

2. **Install OpenSpec locally as a dev dependency:**
   ```bash
   npm install --save-dev @fission-ai/openspec@latest
   ```

3. **Initialize OpenSpec for GitHub Copilot:**
   ```bash
   npx openspec init --tools github-copilot
   ```

4. **Create a `.gitignore` file:**
   Add a `.gitignore` in the project root so dependencies and k6 test output reports stay out of version control while your `openspec/` specs and `.github/` skills remain tracked:
   ```gitignore
   # Dependencies
   node_modules/

   # k6 test outputs & summaries
   summary.json
   *.out.json
   *.out.csv

   # Environment variables
   .env
   .env.local

   # OS & Editor files
   .DS_Store
   Thumbs.db
   .vscode/*
   !.vscode/settings.json
   !.vscode/extensions.json
   ```

5. **Open the workspace in VS Code:**
   ```bash
   code .
   ```
   *(Open the `k6-perf-tests` root folder directly so VS Code loads the `/openspec-` slash commands in Copilot Chat.)*

## Configure OpenSpec (`openspec/config.yaml`)

Update `openspec/config.yaml` with explicit completion rules so the NVIDIA model finishes all multi-file steps without pausing early:

```yaml
schema: spec-driven

context: |
  Tech stack: Grafana k6 (JavaScript ES modules).
  Target test API: https://grafana.com (or https://k6.io).
  OpenSpec is installed locally. Always run CLI commands using `npx openspec`.
  Complete every step of the skill workflow in full before stopping. Do not pause after creating a single file.
  Keep scripts concise, modular, and free of external npm dependencies.

rules:
  proposal:
    - Keep proposals under 150 words
  tasks:
    - Keep tasks short and atomic (1 file per task)
```

## Using the NVIDIA Model in Copilot Chat

1. Open **Copilot Chat** (`Ctrl+Alt+I` / `Cmd+Option+I`) and set the mode dropdown to **Agent**.
2. Click the model selector in the bottom-right corner of the chat box and choose **`NVIDIA: Nemotron 3 Ultra (free)`**.
3. Run your OpenSpec commands (`/openspec-propose`, `/openspec-apply-change`, `/openspec-archive-change`).
4. **If the model pauses mid-task** after creating one or two files, type `continue` in the chat input until all remaining files and checklist items are finished.

## Verify Setup

Run the following commands in your VS Code terminal to confirm everything is ready:

```bash
npx openspec --version
k6 version
```
