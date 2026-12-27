
interface LogoProps {
  size?: number;
  className?: string;
}

export function Logo({
  size = 56,
  className = "",
}: LogoProps) {
  return (
    <img
      src="/careertrack-logo.svg"
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      className={`careertrack-logo ${className}`.trim()}
      draggable={false}
    />
  );
}
