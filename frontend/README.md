# Frontend

React + Vite frontend for the fastapi-react-openapi-starter monorepo.

## Features

- Feature-first architecture with domain-driven organization
- Type-safe API client generation (OpenAPI + Orval)
- Server state with TanStack Query, client state with Zustand
- Internationalization with react-i18next
- Tailwind CSS v4 with shadcn/ui components
- Storybook with a11y addon and shadcn/ui stories
- MSW for API mocking in development and tests
- Coverage thresholds (80% statements/lines/functions, 75% branches) and mutation testing
- TypeScript strict mode with ESLint flat config
- Route-level code splitting and performance optimization

## Project Structure

```
.storybook/                       # Storybook configuration
├── main.ts                       # Storybook main config
└── preview.ts                    # Global decorators and styles

src/
├── app/                          # Vite/React app shell (providers + router)
│   ├── providers/                # Provider composition layer
│   ├── router/                   # Routing configuration
│   ├── App.tsx                   # Root application component
│   └── App.test.tsx              # Application tests
│
├── features/                     # Feature modules (domain-driven)
│   ├── health/
│   │   ├── components/           # Feature components
│   │   ├── hooks/                # Feature wrappers for Orval hooks
│   │   └── pages/                # Feature pages
│   └── users/
│       ├── hooks/                # Feature wrappers for Orval hooks
│       └── pages/                # User pages
│
├── components/                   # shadcn/ui components
│   ├── ui/                       # Base UI components
│   │   ├── accordion.tsx
│   │   ├── alert.tsx
│   │   └── button.tsx
│   ├── accordion.stories.tsx     # Storybook stories
│   ├── alert.stories.tsx
│   └── button.stories.tsx
│
├── lib/                          # Shared utilities
│   └── utils.ts                  # cn() utility for class merging
│
├── shared/                       # Shared/reusable code
│   ├── api/                      # API client & generated code
│   │   ├── client.ts             # Custom axios instance
│   │   └── generated/            # Orval generated code
│   ├── components/               # Shared UI primitives
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   └── LanguageSwitcher.tsx  # Language selector
│   ├── hooks/                    # Shared custom hooks
│   │   └── useLanguageEffect.ts  # HTML lang/dir synchronization
│   ├── layout/                   # Layout components
│   │   ├── AppLayout.tsx
│   │   ├── Header.tsx
│   │   └── SideNav.tsx
│   ├── lib/                      # Utility functions
│   │   └── utils.ts
│   └── store/                    # Global state (Zustand)
│       └── ui.ts
│
├── mocks/                        # MSW mock handlers
│   ├── browser.ts                # Browser MSW worker
│   ├── server.ts                 # Node MSW server
│   └── handlers.ts               # Composes Orval-generated mocks
│
├── test/                         # Global test utilities
│   └── setup.ts                  # Test setup with i18n
│
├── i18n.ts                       # i18next configuration
└── i18next.d.ts                  # TypeScript type definitions

public/
└── locales/                      # Translation files
    ├── en/                       # English translations
    │   └── common.json
    └── hu/                       # Hungarian translations
        └── common.json

components.json                   # shadcn/ui configuration
```

## Getting Started

**Prerequisites:** Node.js 24+

From the `frontend/` directory:

```bash
npm ci

# Start dev server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Testing

```bash
# Run tests
npm test

# Run with coverage
npm run test:coverage

# Mutation testing
npm run test:mutation

# Storybook test runner
npm run test:storybook
```

## Storybook

```bash
# Run Storybook (http://localhost:6006)
npm run storybook

# Build static Storybook
npm run build-storybook

# Add shadcn/ui components with stories from the registry
npx shadcn@latest add @storybook/button-story
npx shadcn@latest add @storybook/card-story
npx shadcn@latest add @storybook/dialog-story
```

## Code Quality

```bash
# Type check
npm run typecheck

# Lint
npm run lint
npm run lint:fix

# Format
npm run format

# Generate API client from OpenAPI spec
npm run api:gen
```

## Contract Sync (OpenAPI)

After backend contract changes:

1. From repo root: `make openapi-export`
2. From `frontend/`: `npm run api:gen`
3. Commit `openapi/openapi.json` and the generated files under `src/shared/api/generated`

## Environment Variables

Create a `frontend/.env` file (optional). Use `frontend/.env.example` as a starting point.

```env
VITE_API_BASE_URL=/api
VITE_ENABLE_MOCKS=true
```

`VITE_ENABLE_MOCKS` only affects development builds. Set it to `false` to disable MSW.

## Code Quality Standards

- Coverage thresholds enforced in Vitest (80% statements/lines/functions, 75% branches)
- Mutation testing via Stryker for test effectiveness
- TypeScript strict mode and ESLint flat config
- Storybook a11y addon for accessibility checks

## Tech Stack

- **React 19.1** - UI library
- **TypeScript 5.9** - Type safety
- **Vite 7.3** - Build tool
- **TanStack Query 5.90** - Server state
- **Zustand 5.0** - Client state
- **React Router 7.9** - Routing
- **Tailwind CSS 4.1** - Styling
- **i18next 25.5** - Internationalization
- **react-i18next 16.0** - React i18n integration
- **React Hook Form 7.63** - Forms
- **Zod 4.1** - Schema validation
- **Orval 7.13** - OpenAPI code generation
- **Vitest 4.0** - Testing framework
- **MSW 2.11** - API mocking
- **Stryker 9.1** - Mutation testing
- **Storybook 10.1** - Component documentation

## License

MIT
