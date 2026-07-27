'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { api } from '../../../service/api';
import { Metrics, Ticket } from '../../../types/ticket';
import { StatusBadge } from '@/components/ui/Status';
import { PriorityBadge } from '@/components/ui/Priority';
import { Header } from '@/components/ui/Header';

export default function TicketDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (params.id) {
      api
        .getTicketById(params.id as string)
        .then(setTicket)
        .catch((err) => console.error(err));
    }
  }, [params.id]);

  const handleUpdate = async (status?: string, priority?: string) => {
    if (!ticket) return;
    setSaving(true);
    try {
      const updated = await api.updateTicket(ticket.id.toString(), { status, priority });
      setTicket(updated);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (!ticket) return <div className='p-8 text-center text-gray-400'>Carregando detalhes do ticket...</div>;


  
  return (
    <>
      <Header />
      <div className='max-w-2xl mx-auto space-y-6 bg-gray-800 p-8 rounded-xl border border-gray-700 shadow-lg'>
        <button onClick={() => router.back()} className='text-sm text-gray-400 hover:text-white transition'>
          ← Voltar para lista
        </button>

        <div className='border-b border-gray-700 pb-4'>
          <div className='flex justify-between items-start gap-4'>
            <h1 className='text-2xl font-bold'>{ticket.subject}</h1>
            <span className='font-mono text-xs text-gray-400'>#{ticket.id}</span>
          </div>
          <p className='text-sm text-gray-400 mt-1'>
            Cliente: <strong className='text-white'>{ticket.customer_name}</strong> | Canal: {ticket.channel}
          </p>
          <p className='text-xs text-gray-500 mt-1'>Criado em: {ticket.created_at}</p>
        </div>

        <div className='space-y-6'>
          <div>
            <div className='flex items-center gap-2 mb-2'>
              <span className='text-sm font-medium text-gray-400'>Status Atual:</span>
              <StatusBadge status={ticket.status} />
            </div>
            <div className='flex gap-2'>
              {(['open', 'in_progress', 'closed'] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => handleUpdate(s, undefined)}
                  disabled={saving}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition ${
                    ticket.status === s ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className='flex items-center gap-2 mb-2'>
              <span className='text-sm font-medium text-gray-400'>Prioridade Atual:</span>
              <PriorityBadge priority={ticket.priority} />
            </div>
            <div className='flex gap-2'>
              {(['low', 'medium', 'high'] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => handleUpdate(undefined, p)}
                  disabled={saving}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition ${
                    ticket.priority === p ? 'bg-red-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}>
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
