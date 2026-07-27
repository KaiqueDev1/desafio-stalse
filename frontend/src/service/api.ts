import { Metrics, Ticket } from '@/types/ticket';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const api = {
  async getTickets(search: string = ''): Promise<Ticket[]> {
    const url = search ? `${API_URL}/tickets?search=${encodeURIComponent(search)}` : `${API_URL}/tickets`;

    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) throw new Error('erro na busca do tickets');
    return res.json();
  },

  async getTicketById(id: string): Promise<Ticket> {
    const res = await fetch(`${API_URL}/tickets/${id}`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Ticket não encontrado');
    return res.json();
  },

  async updateTicket(id: string, data: { status?: string; priority?: string }): Promise<Ticket> {
    const res = await fetch(`${API_URL}/tickets/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
      if (!res.ok) throw new Error("Erro para atualizar ticket no  servidor Python");
      return res.json();
    },
  
    async getMetrics(): Promise<Metrics> {
        const res = await fetch(`${API_URL}/metrics`, { cache: 'no-store' })
        if (!res.ok) throw new Error('Erro no carregameento das metricas');
        return res.json();
  }
};
