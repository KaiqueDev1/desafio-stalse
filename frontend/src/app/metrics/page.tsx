'use client';

import { useEffect, useState } from 'react';
import { api } from '../../service/api';
import { Metrics } from '@/types/ticket';
import { MetricCard } from '@/components/ui/MetricCard';
import { Header } from '@/components/ui/Header';

export default function MetricsPage() {
  const [metrics, setMetrics] = useState<Metrics | null>(null);

  useEffect(() => {
    api.getMetrics().then(setMetrics).catch(console.error);
  }, []);

  if (!metrics) return <div className='p-8 text-center text-gray-400'>Carregando dados das métricas...</div>;

  return (
    <>
      <div className='mx-auto flex w-full max-w-[1440px] items-center px-6 py-4'>
        <div className='flex flex-col w-full items-center justify-between'>
          <h1 className='text-3xl font-bold mb-4'>Dashboard de Métricas (Pandas ETL)</h1>

          <MetricCard title='Total de Tickets Analisados' value={metrics.total_tickets_analisados?.toLocaleString('pt-BR')} />

          <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-4'>
            <div className='bg-gray-800 p-6 rounded-xl border border-gray-700'>
              <h2 className='text-lg font-bold mb-4 border-b border-gray-700 pb-2'>Distribuição de Avaliações</h2>
              <div className='space-y-3'>
                {Object.entries(metrics.distribuicao_scores || {}).map(([score, count]) => (
                  <div key={score} className='flex justify-between items-center text-sm'>
                    <span className='text-gray-300 font-medium'>{score} ★</span>
                    <span className='font-mono bg-gray-700 px-3 py-1 rounded-md text-xs font-bold'>{count.toLocaleString('pt-BR')}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className='bg-gray-800 p-6 rounded-xl border border-gray-700'>
              <h2 className='text-lg font-bold mb-4 border-b border-gray-700 pb-2'>Top Estados com Chamados</h2>
              <div className='space-y-3'>
                {Object.entries(metrics.top_estados || {}).map(([uf, count]) => (
                  <div key={uf} className='flex justify-between items-center text-sm'>
                    <span className='text-gray-300 font-bold'>{uf}</span>
                    <span className='font-mono bg-gray-700 px-3 py-1 rounded-md text-xs font-bold'>{count.toLocaleString('pt-BR')}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
