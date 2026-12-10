type ArrowProps = { className?: string };

export default function Arrow({ className = "" }: ArrowProps) {
  return (
    <svg className={className} aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M4.75 12h14.5M13 5.75 19.25 12 13 18.25" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
