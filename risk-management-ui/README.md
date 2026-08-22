# Risk Management UI

A React and TypeScript frontend for managing organizational risks and their mitigations. The project uses Vite for development, React Router for navigation, Axios for API requests, and Vitest for utility tests.

## Requirements

- Node.js 20 or newer
- npm 10 or newer

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Vite will print the local URL in the terminal, usually `http://localhost:5173`.

The frontend expects the risk management API to be available at `http://localhost:8080`. This base URL is configured in `src/api/client.ts`.

## Application Routes

| Route | Screen |
| --- | --- |
| `/` | Risk dashboard with category, status, and residual-score filters |
| `/risks/new` | Create a risk |
| `/risks/:riskId` | View a risk and its mitigations |
| `/risks/:riskId/edit` | Edit a risk |

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with hot reload |
| `npm run build` | Type-check and create a production build |
| `npm run lint` | Run ESLint across the project |
| `npm run test` | Run the Vitest test suite once |
| `npm run preview` | Serve the production build locally |

## Project Structure

```text
.
├── src/
│   ├── api/
│   │   ├── client.ts             Axios client and API base URL
│   │   ├── mitigatationApi.ts    Mitigation request functions
│   │   └── riskApi.ts            Risk CRUD request functions
│   ├── components/
│   │   ├── MitigationForm.tsx    Form for adding mitigations
│   │   ├── RiskForm.tsx          Shared create/edit risk form
│   │   ├── RiskTable.tsx         Dashboard risk listing
│   │   └── SeverityBadge.tsx     Severity indicator
│   ├── pages/
│   │   ├── RiskDashboard.tsx     Risk register and filters
│   │   ├── CreateRisk.tsx        Risk creation page
│   │   ├── RiskDetail.tsx        Risk details and mitigations
│   │   └── EditRisk.tsx          Risk editing page
│   ├── types/
│   │   ├── risk.ts               Risk request and response types
│   │   └── mitigatation.ts       Mitigation types
│   ├── utils/
│   │   ├── risk.ts               Risk normalization and sorting helpers
│   │   └── risk.test.ts          Utility tests
│   ├── App.tsx                   Routes and root application component
│   ├── App.css                   Application styles
│   ├── index.css                 Global styles
│   └── main.tsx                  Application entry point
├── public/                       Static assets
├── index.html
├── package.json
├── package-lock.json
├── eslint.config.js
├── vite.config.ts
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── README.md
```

## Development Workflow

1. Create or update page-level views under `src/pages/` and reusable UI under `src/components/`.
2. Keep API integrations in `src/api/` and shared domain contracts in `src/types/`.
3. Add focused utility tests under `src/utils/` and run `npm run test`.
4. Run `npm run lint` and `npm run build` before submitting changes.

## API Operations

The API client currently uses these endpoints:

- `GET /risks` with optional `category` and `status` filters
- `GET /risk/:riskId`
- `POST /risk`
- `PUT /risk/:riskId`
- `DELETE /risk/:riskId`
- `POST /:riskId/mitigations`

## Tech Stack

- React 19
- TypeScript 6
- Vite 8
- React Router 7
- Axios
- ESLint
- Vitest
