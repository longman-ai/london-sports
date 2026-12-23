interface JoinButtonProps {
  contact: string;
  label: string;
  name?: string;
  variant?: 'primary' | 'secondary';
}

export default function JoinButton({ contact, label, name, variant = 'primary' }: JoinButtonProps) {
  return (
    <a
      href={contact}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label}${name ? ' for ' + name : ''} (opens in a new tab)`}
      className={`inline-flex gap-1.5 min-h-11 items-center justify-center text-sm font-medium px-3 py-2 rounded-lg transition-colors text-stone-800 ${
        variant === 'primary' ? 'border border-stone-200 hover:bg-stone-50' : 'bg-white hover:bg-emerald-50'
      }`}
    >
      {label}
      <svg aria-hidden="true" className="size-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17 17 7M7 7h10v10" />
      </svg>
    </a>
  );
}
