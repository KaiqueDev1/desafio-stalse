import Link from 'next/link';
import { Ticket } from '@/types/ticket';
import { StatusBadge } from '../ui/Status';
import { PriorityBadge } from '../ui/Priority';

interface TicketProps {
  tickets: Ticket[];
  loading: boolean;
}

export function TicketTable({ tickets, loading }: TicketProps) {
  if (loading) {
    return <div>Ticket sendo carregados...</div>;
  }
  if (tickets.length === 0) {
    return <div>Nenhum Ticket encontrado.</div>;
  }
  return (
    <div className='bg-gray-800 border border-gray-700 rounded-xl overflow-hidden shadow-md'>
      <table className='w-full text-left text-sm'>
        <thead className='bg-gray-900 text-gray-400 uppercase text-xs border-b border-gray-700'>
          <tr>
            <th className='p-4'>ID</th>
            <th className='p-4'>Cliente</th>
            <th className='p-4'>Assunto</th>
            <th className='p-4'>Canal</th>
            <th className='p-4'>Status</th>
            <th className='p-4'>Prioridade</th>
            <th className='p-4'>Ação</th>
          </tr>
        </thead>
        <tbody className='divide-y divide-gray-700'>
          {tickets.map((t) => (
            <tr key={t.id} className='hover:bg-gray-750 transition'>
              <td className='p-4 font-mono font-bold text-gray-400'>#{t.id}</td>
              <td className='p-4 font-semibold text-white'>{t.customer_name}</td>
              <td className='p-4 text-gray-300'>{t.subject}</td>
              <td className='p-4 text-gray-400'>{t.channel}</td>
              <td className='p-4'>
                <StatusBadge status={t.status} />
              </td>
              <td className='p-4'>
                <PriorityBadge priority={t.priority} />
              </td>
              <td className='p-4'>
                <Link href={`/tickets/${t.id}`} className='text-blue-400 hover:text-blue-300 font-medium hover:underline'>
                  Ver detalhes
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
