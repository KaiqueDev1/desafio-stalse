import json
import sqlite3
from pathlib import Path
from fastapi import FastAPI, HTTPException
from typing import Optional
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import httpx
import os
from dotenv import load_dotenv

load_dotenv()

N8N_WEBHOOK_URL = os.getenv("N8N_WEBHOOK_URL")

app = FastAPI(title="Teste tecnico - Stalse - Mini Inbox")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000",      # Endereço padrão do Next.js
        "http://127.0.0.1:3000",      # Fallback do Next.js
        "http://localhost:5678",      # Endereço padrão do n8n
        "http://127.0.0.1:5678",],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

BASE_DIR = Path(__file__).resolve().parent.parent
METRICS_PATH = BASE_DIR / "data" / "processed" / "metrics.json"
DB_PATH = Path(__file__).resolve().parent / "db.sqlite"

class TicketUpdate(BaseModel):
    status: Optional[str] = None
    priority: Optional[str] = None
 
def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS tickets(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            created_at TEXT NOT NULL,
            customer_name TEXT NOT NULL,
            channel TEXT NOT NULL,
            subject TEXT NOT NULL,
            status TEXT NOT NULL,
            priority TEXT NOT NULL
        )
    """)

    cursor.execute("SELECT COUNT(*) FROM tickets")
    if cursor.fetchone()[0] == 0:
        seeds = [
            (
                "2026-03-01 10:30",
                "Ana Silva",
                "Email",
                "Atraso na entrega do produto",
                "open",
                "high",
            ),
            (
                "2026-03-01 11:15",
                "Carlos Eduardo",
                "WhatsApp",
                "Dúvida sobre fatura de cartão",
                "in_progress",
                "medium",
            ),
            (
                "2026-03-01 14:00",
                "Mariana Costa",
                "Chat",
                "Solicitação de reembolso",
                "open",
                "high",
            ),
            (
                "2026-03-02 09:10",
                "João Pedro",
                "Email",
                "Erro ao efetuar login",
                "closed",
                "low",
            ),
            (
                "2026-03-02 09:45",
                "Lucas Lima",
                "WhatsApp",
                "Troca de tamanho de camiseta",
                "open",
                "medium",
            ),
            (
                "2026-03-02 10:20",
                "Fernanda Souza",
                "Chat",
                "Problema na chave PIX",
                "in_progress",
                "high",
            ),
            (
                "2026-03-02 13:00",
                "Gabriel Alves",
                "Email",
                "Atualização de endereço cadastral",
                "closed",
                "low",
            ),
            (
                "2026-03-03 08:30",
                "Beatriz Ramos",
                "WhatsApp",
                "Pedido veio incompleto",
                "open",
                "high",
            ),
            (
                "2026-03-03 10:15",
                "Rodrigo Martins",
                "Chat",
                "Cancelamento de assinatura",
                "in_progress",
                "medium",
            ),
            (
                "2026-03-03 11:50",
                "Camila Rocha",
                "Email",
                "Elogio ao atendimento",
                "closed",
                "low",
            ),
            (
                "2026-03-03 14:10",
                "Thiago Mendes",
                "WhatsApp",
                "Código de rastreio inválido",
                "open",
                "high",
            ),
            (
                "2026-03-04 09:00",
                "Patricia Gomes",
                "Chat",
                "Segunda via do boleto bancário",
                "closed",
                "low",
            ),
            (
                "2026-03-04 10:30",
                "Rafael Barbosa",
                "Email",
                "Estorno não processado",
                "in_progress",
                "high",
            ),
            (
                "2026-03-04 11:20",
                "Vanessa Dias",
                "WhatsApp",
                "Dúvida técnica de integração",
                "open",
                "medium",
            ),
            (
                "2026-03-04 15:40",
                "Marcelo Ribeiro",
                "Chat",
                "Alteração de e-mail da conta",
                "closed",
                "low",
            ),
            (
                "2026-03-05 08:00",
                "Juliana Freitas",
                "Email",
                "Cobrança indevida recorrente",
                "open",
                "high",
            ),
            (
                "2026-03-05 09:15",
                "Bruno Carvalho",
                "WhatsApp",
                "Cupom de desconto expirado",
                "in_progress",
                "low",
            ),
            (
                "2026-03-05 10:50",
                "Amanda Oliveira",
                "Chat",
                "Produto com defeito de fábrica",
                "open",
                "high",
            ),
            (
                "2026-03-05 13:30",
                "Diego Fernandes",
                "Email",
                "Consulta de prazo de garantia",
                "closed",
                "low",
            ),
            (
                "2026-03-05 16:00",
                "Larissa Nunes",
                "WhatsApp",
                "Acompanhamento de chamado #402",
                "in_progress",
                "medium",
            ),
        ]

        cursor.executemany(
            """
            INSERT INTO tickets (created_at, customer_name, channel, subject, status, priority)
            VALUES (?, ?, ?, ?, ?, ?)
            """,
            seeds,
        )

    conn.commit()
    conn.close()

init_db()


@app.get("/tickets")
def get_tickets(search: Optional[str] = None):
    conn = get_db()
    cursor = conn.cursor()

    if search:
        query = """
            SELECT * FROM tickets
            WHERE customer_name LIKE ? OR subject LIKE ? OR channel LIKE ?
            ORDER BY id DESC            
        """
        term = f"%{search}%"
        cursor.execute(query, (term, term, term))
    else: 
        cursor.execute("SELECT * FROM tickets ORDER BY id DESC")

    rows = cursor.fetchall()
    conn.close()

    return [dict(row) for row in rows]

@app.get("/tickets/{ticket_id}")
def get_ticket_by_id(ticket_id: int):
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM tickets WHERE id = ?", (ticket_id,))
    row = cursor.fetchone()
    conn.close()

    if not row:
        raise HTTPException(status_code=404, detail="Ticket não encontrado")

    return dict(row)

@app.patch("/tickets/{ticket_id}")
def update_ticket(ticket_id: int, ticket_data: TicketUpdate):
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM tickets WHERE id = ?", (ticket_id,))
    ticket = cursor.fetchone()

    if not ticket:
        conn.close()
        raise HTTPException(status_code=404, detail="Ticket não encontrado")

    new_status = (
        ticket_data.status if ticket_data.status is not None else ticket["status"]
    )
    new_priority = (
        ticket_data.priority
        if ticket_data.priority is not None
        else ticket["priority"]
    )

    cursor.execute(
        """
        UPDATE tickets
        SET status = ?, priority = ?
        WHERE id = ?
        """,
        (new_status, new_priority, ticket_id),
    )

    conn.commit()

    cursor.execute("SELECT * FROM tickets WHERE id = ?", (ticket_id,))
    updated_ticket = dict(cursor.fetchone())
    conn.close()

    if new_status == "close" or new_priority == "high":
        try:
            if N8N_WEBHOOK_URL:
                with httpx.Client(timeout=3.0) as client:
                    client.post(N8N_WEBHOOK_URL, json=updated_ticket)
        except Exception as e:
            print(f"Erro ao eenviar requsiição ao n8n: {e}")

    return updated_ticket

@app.get("/metrics")
def get_metrics():
    if not METRICS_PATH.exists():
        raise HTTPException(
            status_code=404,
            detail="Metrica não encontrada. Necessario execução do etl"
        )
    
    with open(METRICS_PATH, 'r', encoding='utf-8') as f:
        metrics = json.load(f)

    return metrics
