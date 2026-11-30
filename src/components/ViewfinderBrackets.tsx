interface ViewfinderBracketsProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  tone?: 'muted' | 'accent' | 'bright';
}

export function ViewfinderBrackets({
  className = '',
  size = 'md',
  tone = 'muted',
}: ViewfinderBracketsProps) {
  const dim = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-6 h-6',
  }[size];

  const color = {
    muted: 'border-[#F4F0E8]/30',
    accent: 'border-[#B49A73]/75',
    bright: 'border-[#F4F0E8]/70',
  }[tone];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
    >
      <span className={`absolute top-0 left-0 ${dim} border-t border-l ${color}`} />
      <span className={`absolute top-0 right-0 ${dim} border-t border-r ${color}`} />
      <span className={`absolute bottom-0 left-0 ${dim} border-b border-l ${color}`} />
      <span className={`absolute bottom-0 right-0 ${dim} border-b border-r ${color}`} />
    </div>
  );
}
