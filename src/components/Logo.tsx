type Props = {
  className?: string;
  showWord?: boolean;
};

export default function Logo({ className = "", showWord = true }: Props) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <img
        src="/logo-mark.png"
        alt=""
        width={151}
        height={128}
        draggable={false}
        className="h-10 w-auto select-none sm:h-11"
      />
      {showWord && (
        <span className="font-display text-xl font-bold tracking-tight text-white">
          Infra<span className="text-[#2ee6a6]">gle</span>
        </span>
      )}
    </span>
  );
}
