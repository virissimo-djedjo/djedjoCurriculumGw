# DjedjoCurriculumGw

Sistema web de criação de currículos profissionais com análise por IA.

## Estrutura do projeto

```
djedjo-curriculum-gw/
├── backend/        # API REST (Node.js + Express + Sequelize)
├── frontend/       # UI (Next.js + Tailwind + shadcn/ui)
├── docs/           # Documentação e DER
├── docker-compose.yml
├── .gitignore
└── README.md
```

## Pré-requisitos

- Node.js >= 20
- pnpm (recomendado) ou npm
- Docker + Docker Compose

## Setup rápido

```bash
# 1. Subir o banco
docker compose up -d postgres

# 2. Setup do backend
cd backend
pnpm install
pnpm db:migrate
pnpm dev

# 3. Setup do frontend (em outro terminal)
cd frontend
pnpm install
pnpm dev
```

Backend: http://localhost:3001
Frontend: http://localhost:3000

## Documentação

Veja `docs/` para o Documento de Especificação de Requisitos (DER).