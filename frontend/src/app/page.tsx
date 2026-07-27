import { Header } from '@/components/ui/Header';
import MetricsPage from './metrics/page';
import TicketPage from './tickets/page';

export default function Home() {
  return (
    <div className='flex flex-col'>
      <Header />
      <MetricsPage />
      <TicketPage />
    </div>
  );
}
