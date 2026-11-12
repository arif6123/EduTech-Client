interface CardCornerWaveProps {
  accentClass: string;
}

export default function CardCornerWave({ accentClass }: CardCornerWaveProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 132 72"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute -right-px -bottom-px z-0 h-[72px] w-[132px] fill-current ${accentClass}`}
    >
      <path
        className="opacity-[0.06]"
        d="M132 0V72H0C20 60 29 39 54 32C78 25 94 13 132 0Z"
      />
      <path
        className="opacity-10"
        d="M132 24V72H18C38 63 48 48 70 44C94 40 107 31 132 24Z"
      />
      <path
        className="opacity-[0.16]"
        d="M132 44V72H43C63 66 74 57 94 55C111 53 121 48 132 44Z"
      />
    </svg>
  );
}
