interface BrandMarkProps {
  size?: number;
  className?: string;
}

export function BrandMark({ size = 36, className = '' }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <rect width="40" height="40" rx="10" fill="#0F172A" />
      <path
        d="M20 7.5C23.5 11.5 25.5 16.5 25.5 22.5H14.5C14.5 16.5 16.5 11.5 20 7.5Z"
        fill="#10B981"
      />
      <circle cx="20" cy="17.5" r="2.5" fill="#0F172A" />
      <path d="M14.5 20L10.5 24.5H14.5V20Z" fill="#34D399" />
      <path d="M25.5 20L29.5 24.5H25.5V20Z" fill="#34D399" />
      <path d="M16 25.5H24L20 32.5L16 25.5Z" fill="#F59E0B" />
    </svg>
  );
}
