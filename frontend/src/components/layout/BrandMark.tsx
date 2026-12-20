interface BrandMarkProps {
  className?: string;
}

/** Crisp geometric vault/sector mark tailored for Arctic Data Lab. */
export function BrandMark({ className = 'h-7 w-7' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="28" height="28" rx="3" stroke="#5C8992" strokeWidth="1.75" />
      <rect x="7" y="7" width="8" height="8" rx="1" fill="#5C8992" />
      <rect x="17" y="7" width="8" height="8" rx="1" stroke="#B8C9C5" strokeWidth="1.5" />
      <rect x="7" y="17" width="8" height="8" rx="1" stroke="#B8C9C5" strokeWidth="1.5" />
      <rect x="17" y="17" width="8" height="8" rx="1" fill="#244454" stroke="#5C8992" strokeWidth="1.5" />
    </svg>
  );
}
