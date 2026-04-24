# HR Workflow Designer Module (MVP)

A simple but complete full-stack implementation of the **Tredence Analytics Full Stack Engineering Intern Case Study**.  
This MVP lets HR admins visually design workflows, configure each workflow node, run sandbox simulation, and review validation feedback.

## 1) Project Title
**HR Workflow Designer Module**

## 2) Features
- Drag-and-drop workflow builder using React Flow.
- Node types:
  - Start Node
  - Task Node
  - Approval Node
  - Automated Step Node
  - End Node
- Connect nodes with edges.
- Delete selected nodes and auto-remove connected edges.
- Right-side dynamic node configuration panel based on selected node type.
- Automation actions loaded from backend API.
- Sandbox simulation panel:
  - Serializes graph JSON
  - Calls backend `/api/simulate`
  - Shows ordered execution steps
  - Shows validation errors
  - Shows cycle status
- Validation rules implemented:
  - Must contain Start Node
  - Must contain End Node
  - Detect disconnected nodes
  - Detect cycle
  - Start node must have no incoming edge

## 3) Tech Stack
### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- React Flow

### Backend
- Node.js
- Express.js

### Data Storage
- In-memory + static JSON data module (simple and lightweight)

## 4) Folder Structure
```text
hr_workflow/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   └── Sidebar.tsx
│   │   ├── hooks/
│   │   │   └── useAutomations.ts
│   │   ├── nodes/
│   │   │   ├── ApprovalNode.tsx
│   │   │   ├── AutomatedNode.tsx
│   │   │   ├── BaseNodeCard.tsx
│   │   │   ├── EndNode.tsx
│   │   │   ├── StartNode.tsx
│   │   │   ├── TaskNode.tsx
│   │   │   └── index.ts
│   │   ├── panels/
│   │   │   ├── NodeConfigPanel.tsx
│   │   │   └── SandboxPanel.tsx
│   │   ├── types/
│   │   │   └── workflow.ts
│   │   ├── utils/
│   │   │   ├── nodeFactory.ts
│   │   │   └── workflowValidation.ts
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── tsconfig.app.json
│   ├── tsconfig.json
│   ├── tsconfig.node.json
│   └── vite.config.ts
├── server/
│   ├── controllers/
│   │   ├── automationController.js
│   │   └── simulationController.js
│   ├── data/
│   │   └── automations.js
│   ├── routes/
│   │   └── index.js
│   ├── services/
│   │   ├── simulationService.js
│   │   └── validationService.js
│   ├── index.js
│   └── package.json
└── README.md
```

## 5) Installation Steps
### Prerequisites
- Node.js 18+
- npm 9+

### Clone and setup
```bash
git clone <your-repo-url>
cd hr_workflow
```

Install frontend dependencies:
```bash
cd client
npm install
```

Install backend dependencies:
```bash
cd ../server
npm install
```

## 6) How to Run Frontend
```bash
cd client
npm run dev
```
Frontend runs at: `http://localhost:5173`

If backend runs on a different host/port, set:
```bash
VITE_API_BASE_URL=http://localhost:4000
```

## 7) How to Run Backend
```bash
cd server
npm run dev
```
Backend runs at: `http://localhost:4000`

Health check:
```bash
GET http://localhost:4000/health
```

## 8) API Endpoints
### GET `/api/automations`
Returns mock automation list:
```json
[
  { "id": "send_email", "label": "Send Email", "params": ["to", "subject"] },
  { "id": "generate_doc", "label": "Generate Document", "params": ["template", "recipient"] }
]
```

### POST `/api/simulate`
Request body:
```json
{
  "nodes": [],
  "edges": []
}
```

Response body:
```json
{
  "orderedSteps": ["start-1", "task-2", "end-3"],
  "validationMessages": [],
  "hasCycle": false
}
```

## 9) Validation Rules
Implemented on backend simulation service:
1. Must contain Start Node
2. Must contain End Node
3. Detect disconnected nodes
4. Detect graph cycle
5. Start Node should have no incoming edge

## 10) Assumptions
- MVP focuses on usability and correctness over advanced workflow engine behavior.
- A topological-like order is returned for simulation logs.
- For cyclic graphs, any missing nodes are appended in output for visibility.
- Storage is intentionally kept simple and in-memory/static data.

## 11) Future Improvements
- Persist workflows using database (PostgreSQL/MongoDB).
- Save/load multiple workflow templates.
- Undo/redo support on canvas.
- Better edge validation (e.g., enforce start/outgoing and end/incoming semantics).
- Add authentication/role-based access.
- Add unit/integration tests.
- Add import/export of workflow JSON files.

## 12) Screenshots (Placeholders)
- `docs/screenshots/main-dashboard.png`
- `docs/screenshots/node-config-panel.png`
- `docs/screenshots/sandbox-simulation.png`

## 13) Deployment Steps
### Backend
- Deploy `server` as a Node service (Render, Railway, EC2, Azure App Service, etc.).
- Set port env var and CORS as needed.

### Frontend
- Build static assets:
```bash
cd client
npm run build
```
- Deploy `dist/` on Vercel/Netlify/S3 + CloudFront.
- Set `VITE_API_BASE_URL` to deployed backend URL.

---

### Quick Start (2 terminals)
Terminal 1:
```bash
cd server && npm install && npm run dev
```

Terminal 2:
```bash
cd client && npm install && npm run dev
```

Open: `http://localhost:5173`
