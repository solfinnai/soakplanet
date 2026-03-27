const typeColors: Record<string, string> = {
  natural: 'bg-emerald-100 text-emerald-800',
  developed: 'bg-blue-100 text-blue-800',
  resort: 'bg-amber-100 text-amber-800',
  primitive: 'bg-stone-100 text-stone-700',
  Easy: 'bg-green-100 text-green-800',
  Moderate: 'bg-yellow-100 text-yellow-800',
  Challenging: 'bg-red-100 text-red-800',
  Low: 'bg-green-100 text-green-800',
  High: 'bg-red-100 text-red-800',
};

export default function Badge({ label, className }: { label: string; className?: string }) {
  const colors = typeColors[label] || 'bg-gray-100 text-gray-700';
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold capitalize ${colors} ${className || ''}`}
    >
      {label}
    </span>
  );
}
