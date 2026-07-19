type LogoProps = {
  className?: string;
};

export function Logo({ className = '' }: LogoProps) {
  return (
    <span
      role="img"
      aria-label="Hamza — Software Engineer"
      className={className}
      style={{
        backgroundImage: 'url(/shortlogo.png)',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        backgroundSize: 'cover',
      }}
    />
  );
}
