# Local Development Setup Guide

## Recommended IDE: VS Code
For a Full Stack JavaScript/TypeScript project (React + NestJS), **Visual Studio Code (VS Code)** is highly recommended due to its rich ecosystem and lightweight nature.

**Alternative**: JetBrains WebStorm (Paid, but excellent out-of-the-box support).

## VS Code Extensions
Install these extensions to maximize productivity:

### Essential
- **ESLint**: Real-time linting for JavaScript/TypeScript.
- **Prettier**: Automatic code formatting.
- **Docker**: Manage containers and view logs directly from the IDE.
- **DotENV**: Syntax highlighting for `.env` files.

### Backend (NestJS)
- **NestJS File Explorer**: Easily navigate NestJS modules and services.
- **Pretty TypeScript Errors**: Makes TS errors much easier to read.

### Frontend (React)
- **ES7+ React/Redux/React-Native snippets**: Useful shortcuts (e.g., `rafce`).
- **vscode-styled-components**: If you decide to use styled-components later.

## Workspace Settings
Create a `.vscode/settings.json` file in the root directory to enforce consistency:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "files.exclude": {
    "node_modules": true,
    "dist": true,
    "coverage": true
  }
}
```

## Running the Project Locally

### Prerequisites
- **Node.js** (v18 or higher)
- **Docker Desktop** (Required for DB & Observability)

### Step-by-Step
1.  **Infrastructure**:
    ```bash
    docker-compose up -d
    ```
    *Starts Postgres (5432), Elastic (9200), Prometheus (9090), Grafana (3000)*

2.  **Backend (NestJS)**:
    ```bash
    cd backend
    npm install
    npm run start:dev
    ```
    *Runs on http://localhost:3001*

3.  **Frontend (React)**:
    ```bash
    cd frontend
    npm install
    npm run dev
    ```
    *Runs on http://localhost:5173*

## Debugging
- **Backend**: VS Code's "JavaScript Debug Terminal" is great. Open it and run `npm run start:dev` to hit breakpoints in TS code.
- **Frontend**: Use **React Developer Tools** browser extension.
