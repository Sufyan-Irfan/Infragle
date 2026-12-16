type Props = {
  className?: string;
  showWord?: boolean;
};

export default function Logo({ className = "", showWord = true }: Props) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 shadow-[0_0_24px_-4px_rgba(109,94,252,0.8)]">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none" aria-hidden="true">
          <path
            d="M5 4.5h3.2v15H5v-15ZM10.6 4.5h3.2v15h-3.2v-15ZM16.2 4.5H19v6.4h-2.8V4.5Zm0 8.2H19v6.8h-2.8v-6.8Z"
            fill="currentColor"
          />
        </svg>
        <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.45),transparent_55%)]" />
      </span>
      {showWord && (
        <span className="font-display text-xl font-bold tracking-tight text-white">
          Infra<span className="text-gradient">gle</span>
        </span>
      )}
    </span>
  );
}
