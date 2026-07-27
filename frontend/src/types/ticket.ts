export interface Ticket {
  id: number;
  created_at: string;
  customer_name: string;
  channel: string;
  subject: string;
  status: 'open' | 'in_progress' | 'closed';
  priority: 'low' | 'medium' | 'high';
}

export interface Metrics {
  total_tickets_analisados: number;
  tickets_por_dia: Record<string, number>;
  distribuicao_scores: Record<string, number>;
  top_estados: Record<string, number>;
}