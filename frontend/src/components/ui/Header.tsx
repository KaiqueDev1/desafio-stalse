'use client';
import Link from 'next/link';

export function Header() {
  return (
    <section className='mx-auto flex w-full max-w-[1440px] items-center px-6 py-4'>
      <div className='flex w-full items-center justify-between'>
        <div className='text-xl font-semibold text-white'>Desafio - Stalse</div>
        <div className='flex gap-6'>
          <Link href='/' title='Home' className='text-zinc-400 transition-colors hover:text-white'>
            Home
          </Link>
          <Link href='/metrics' title='Metrics' className='text-zinc-400 transition-colors hover:text-white'>
            Metrics
          </Link>
          <Link href='/tickets' title='Tickets' className='text-zinc-400 transition-colors hover:text-white'>
            Tickets
          </Link>
        </div>
      </div>
    </section>
  );
}
