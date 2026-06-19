# Rifa System

Sistema de controle de rifas para instituições beneficentes.

## Funcionalidades

- Cadastro e gerenciamento de rifas
- Controle de bilhetes (disponível / reservado / pago)
- Cadastro de participantes
- Controle financeiro com relatório de devedores
- Sorteio automático

## Stack

- **Frontend**: React + Vite + Tailwind CSS + Recharts
- **Backend**: Node.js + Express + Prisma ORM
- **Banco de dados**: PostgreSQL (Supabase — gratuito)
- **Hospedagem**: Vercel (frontend) + Railway (backend)

---

## Como rodar localmente

### Pré-requisitos

- Node.js 18+
- Uma conta gratuita no [Supabase](https://supabase.com) para o banco de dados

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/rifa-system.git
cd rifa-system
```

### 2. Configure o Backend

```bash
cd backend
npm install
cp .env.example .env
```

Edite o arquivo `.env` com a URL do seu banco de dados Supabase:
```
DATABASE_URL="postgresql://postgres:[SUA_SENHA]@db.[SEU_PROJETO].supabase.co:5432/postgres"
JWT_SECRET="uma_chave_secreta_forte"
PORT=3001
```

Execute as migrations e o seed:
```bash
npm run db:push
npm run db:seed
```

Inicie o servidor:
```bash
npm run dev
```

### 3. Configure o Frontend

```bash
cd ../frontend
npm install
npm run dev
```

Acesse http://localhost:5173

**Login padrão:** admin@rifa.com | **Senha:** admin123

---

## Deploy gratuito

### Banco de dados — Supabase
1. Crie conta em supabase.com
2. Crie um novo projeto
3. Copie a connection string em *Settings > Database*

### Backend — Render (gratuito)
1. Crie conta em render.com
2. *New > Web Service* > conecte o repositório GitHub
3. Configure a pasta root como `backend`
4. Build command: `npm install && npx prisma generate && npx prisma db push`
5. Start command: `npm start`
6. Adicione as variáveis de ambiente: `DATABASE_URL` e `JWT_SECRET`
7. Copie a URL gerada (ex: https://rifa-system-api.onrender.com)

> Obs: No plano gratuito o serviço "dorme" após 15 min sem uso e demora ~30s para acordar na primeira requisição.

### Frontend — Vercel
1. Crie conta em vercel.com
2. *New Project* > importe o repositório GitHub
3. Configure a pasta root como `frontend`
4. Adicione a variável de ambiente:
   - `VITE_API_URL` = URL do seu backend no Render (sem barra no final)
