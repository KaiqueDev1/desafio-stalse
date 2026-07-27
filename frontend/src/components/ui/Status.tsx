interface StatusProps {
  status: string;
}

export function StatusBadge({ status }: StatusProps) {
  const styles: Record<string, string> = {
    closed: 'bg-green-900 text-green-300 border-green-700',
    in_progress: 'bg-yellow-900 text-yellow-300 border-yellow-700',
    open: 'bg-blue-900 text-blue-300 border-blue-700',
  };

  return <span className={`px-2.5 py-1 rounded-md text-xs font-bold uppercase border ${styles[status] || 'bg-gray-700 text-gray-300'}`}>{status}</span>;
}
