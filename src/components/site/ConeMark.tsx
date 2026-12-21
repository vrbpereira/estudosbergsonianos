// O cone invertido de "Matéria e Memória": a memória (base) tocando o presente (plano) pelo vértice.
export function ConeMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <ellipse cx="32" cy="12" rx="20" ry="6" />
      <path d="M12 12 32 52 52 12" />
      <ellipse cx="32" cy="26" rx="13" ry="3.8" />
      <ellipse cx="32" cy="38" rx="7" ry="2.2" />
      <path d="M6 52h52l-8 8H-2z" transform="translate(4 0)" />
    </svg>
  );
}
