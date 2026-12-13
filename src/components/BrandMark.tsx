interface BrandMarkProps {
  size?: number;
  className?: string;
}

export function BrandMark({ size = 36, className = '' }: BrandMarkProps) {
  return (
    <span
      style={{ width: size, height: size }}
      className={`inline-flex items-center justify-center rounded-xl overflow-hidden bg-black shrink-0 select-none ${className}`}
    >
      <img
        src="/assets/aistudio/IMG-20261213-WA0049_05a300de.jpg"
        alt="LiftOff Academy logo"
        className="w-full h-full object-cover object-center scale-[1.58]"
        draggable={false}
      />
    </span>
  );
}
