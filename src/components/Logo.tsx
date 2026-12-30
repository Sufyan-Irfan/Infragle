type Props = {
  className?: string;
  showWord?: boolean;
  tone?: "light" | "dark";
};

export default function Logo({ className = "", showWord = true, tone = "light" }: Props) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img
        src="/logo-mark.png"
        alt=""
        width={151}
        height={128}
        draggable={false}
        className="h-8 w-auto select-none sm:h-9"
      />
      {showWord && (
        <span
          className={`font-display text-[1.2rem] font-bold tracking-tight ${
            tone === "dark" ? "text-white" : "text-ink"
          }`}
        >
          Infra<span className={tone === "dark" ? "text-sky" : "text-accent"}>gle</span>
        </span>
      )}
    </span>
  );
}
