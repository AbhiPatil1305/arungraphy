interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function Logo({ className = '', size = 'md' }: LogoProps) {
  const heightClasses = {
    sm: 'h-9 sm:h-11',
    md: 'h-12 sm:h-14',
    lg: 'h-24 sm:h-32 md:h-36',
  }[size];

  return (
    <img
      src="/images/portfolio/IMG_1130.PNG"
      alt="ARUNGRAPHY"
      className={`w-auto object-contain select-none ${heightClasses} ${className}`}
    />
  );
}
