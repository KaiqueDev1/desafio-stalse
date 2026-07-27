# Desafio tecnico - Stalse - Mini Inbox

Sistema de gerenciamento de tickets de atendimento e análise de métricas operacionais desenvolvido como solução para o desafio técnico da Stalse.

A aplicação conta com um pipeline de **ETL em Python (Pandas)**, uma **API RESTful com FastAPI e SQLite**, automação de fluxos com **n8n via Webhook** e uma interface web moderna em **Next.js (App Router)** com **Tailwind CSS** e **React Compiler**.

---

## 🛠️ Tecnologias Utilizadas

- **Backend & ETL:**
  - Python 3.10+
  - FastAPI (Framework API)
  - Pandas & OpenPyXL (Processamento de dados e geração do `metrics.json`)
  - SQLite3 (Banco de dados embarcado)
  - `httpx` (Disparo assíncrono de Webhooks)
  - `python-dotenv` (Gestão de variáveis de ambiente)

- **Automation & Workflows:**
  - n8n (Gatilhos via Webhook e automação pós-atualização)

- **Frontend:**
  - Next.js 14+ (App Router)
  - TypeScript & React Compiler
  - Tailwind CSS (Estilização)

---

## 📁 Estrutura do Repositório

```text
/
├── backend/                  # API REST em FastAPI
│   ├── main.py               # Endpoints (/tickets, /metrics, PATCH com Webhook)
│   ├── db.sqlite             # Banco SQLite local
│   ├── .env.example          # Modelo de variáveis de ambiente
│   └── requirements.txt      # Dependências do Python
├── data/                     # Armazenamento de dados
│   ├── raw/                  # Dataset original (CSV/XLSX)
│   └── processed/            # Dados processados (metrics.json)
├── etl.py                    # Script do Pandas para extração e cálculo
├── frontend/                 # Aplicação Web em Next.js
│   ├── src/
│   │   ├── app/              # Rotas da aplicação (/tickets, /tickets/[id], /dashboard)
│   │   ├── components/       # Componentes visuais isolados (Tabela, Badges, Cards)
│   │   ├── services/         # Camada de comunicação com a API (api.ts)
│   │   └── types/            # Interfaces TypeScript (ticket.ts)
│   └── .env.example          # Modelo de variáveis de ambiente do Next.js
├── n8n/                      # Evidências do Workflow
│   ├── workflow.json         # Export do fluxo do n8n em JSON
│   └── screenshot.png        # Print da execução com sucesso
└── README.md                 # Documentação oficial
```

---

🔗 Dataset Utilizado
Os dados analíticos foram extraídos e tratados a partir do seguinte conjunto de dados público do Kaggle:

Fonte: <a href="https://www.kaggle.com/datasets/olistbr/brazilian-ecommerce">Brazilian E-Commerce Public Dataset by Olist</a>

### 1. Como Executar o Projeto Backend

```
git clone https://github.com/KaiqueDev1/desafio-stalse
cd desafio-stalse
```

### 2. Executar o Backend (Python / FastAPI)

#### 2.1 Entre na pasta (backend)

```
cd backend
```

#### 2.2 Crie e ative o ambiente virtual (venv):

```
python -m venv venv
.\venv\Scripts\activate
```

### 3 Instale as dependencias

```
pip install fastapi "fastapi[standard]" pandas openpyxl httpx python-dotenv
```

### 4 Configure as variáveis de ambiente:

```
cp .env.example .env
```

#### 4.1 Abra o arquivo .env dentro da pasta backend e configure a URL de escuta do seu n8n:

```
N8N_WEBHOOK_URL=http://localhost:5678/webhook-test/ticket-updated
```

### Payload do N8N
```
[
  {
    "headers": {
      "host": "localhost:5678",
      "accept": "*/*",
      "accept-encoding": "gzip, deflate",
      "connection": "keep-alive",
      "user-agent": "python-httpx/0.28.1",
      "content-length": "172",
      "content-type": "application/json"
    },
    "params": {},
    "query": {},
    "body": {
      "id": 11,
      "created_at": "2026-03-03 14:10",
      "customer_name": "Thiago Mendes",
      "channel": "WhatsApp",
      "subject": "Código de rastreio inválido",
      "status": "closed",
      "priority": "high"
    },
    "webhookUrl": "http://localhost:5678/webhook/ticket-updated",
    "executionMode": "production"
  }
]
```

### 5. Inicie o servidor da API

```
fastapi dev main.py
```

(O servidor irá inciar em http://127.0.0.1:8000.)

## Rotas importantes:

http://127.0.0.1:8000/docs -> Documentação da API <br/>
http://127.0.0.1:8000/metrics -> Retorna as métricas <br/>
http://127.0.0.1:8000/tickets -> Retorna tickets

---

### 1. Como Executar o Projeto Front-end

Com o servidor backend funcionando, entre na pasta frontend

```
cd frontend
```

#### Instale as dependências do projeto:

```
npm install
```

#### Configure o .env para receber a API criada em Python

```
cp .env.example .env.local
```

#### Inicie o ambiente de desenvolvimento

```
npm run dev
```

(O servidor irá rodar da porta http://localhost:3000/)

## Rotas importantes:

http://localhost:3000/ -> Pagina inicial com metricas e tickets <br/>
http://localhost:3000/metrics -> Retorna as metricas <br/>
http://localhost:3000/tickets -> Retorna os tickets <br/>
http://localhost:3000/tickets/[id] -> Detalhes do ticket para alterar Status e Prioridade
