'use client';

import { useEffect, useState } from 'react';
import { api } from '../../service/api';
import { Ticket } from '@/types/ticket';
import { TicketTable } from '../../components/ui/TicketTable';
import { Header } from '@/components/ui/Header';

export default function TicketPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const loadTickets = async () => {
      try {
        const data = await api.getTickets(search);
        if (isMounted) {
          setTickets(data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };
    loadTickets();

    return () => {
      isMounted = false;
    };
  }, [search]);

  return (
    <>
      <div className='mx-auto flex w-full max-w-[1440px] items-center px-6 py-4'>
        <div className='flex flex-col w-full items-center justify-between'>
          <div className='items-center justify-center flex flex-col space-y-6 max-w-[1440px]'>
            <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4'>
              <h1 className='text-3xl font-bold'>Gerenciamento de Tickets</h1>
              <input
                type='text'
                placeholder='Buscar por cliente, assunto ou canal...'
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className='bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 w-full sm:w-80 text-sm text-white focus:outline-none focus:border-blue-500'
              />
            </div>

            <TicketTable tickets={tickets} loading={loading} />
          </div>
        </div>
      </div>
    </>
  );
}
