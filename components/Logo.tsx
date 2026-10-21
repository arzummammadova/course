export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg
      width="39"
      height="24"
      viewBox="0 0 39 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="9.75" y="18" width="29.25" height="6" rx="2" fill="#1B63ED" />
      <rect x="4.875" y="9" width="19.5" height="6" rx="2" fill="#1B63ED" />
      <rect width="29.25" height="6" rx="2" fill="#1B63ED" />
    </svg>
  );
}
