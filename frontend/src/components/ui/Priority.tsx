interface PriorityProps {
  priority: string;
}

export function PriorityBadge({ priority }: PriorityProps) {
  const styles: Record<string, string> = {
    high: 'bg-red-900 text-red-300 border-red-700',
    medium: 'bg-orange-900 text-orange-300 border-orange-700',
    low: 'bg-gray-800 text-gray-300 border-gray-600',
  };

  return <span className={`px-2.5 py-1 rounded-md text-xs font-bold uppercase border ${styles[priority] || 'bg-gray-700 text-gray-300'}`}>{priority}</span>;
}