interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function Logo({ className = '', size = 'md' }: LogoProps) {
  const sizeClasses = {
    sm: 'text-base tracking-[0.26em]',
    md: 'text-lg sm:text-xl tracking-[0.28em]',
    lg: 'text-3xl sm:text-5xl md:text-6xl tracking-[0.3em]',
  }[size];

  return (
    <span
      className={`inline-flex items-center gap-2.5 font-display font-medium uppercase text-[#F4F0E8] select-none ${sizeClasses} ${className}`}
    >
      <span className="relative inline-flex items-center">
        <span
          aria-hidden="true"
          className="mr-2 inline-block h-[1px] w-3.5 bg-[#B49A73]/80 align-middle"
        />
        ARUNGRAPHY
        <span
          aria-hidden="true"
          className="ml-1 inline-block h-1 w-1 rounded-full bg-[#B49A73] align-super"
        />
      </span>
    </span>
  );
}
