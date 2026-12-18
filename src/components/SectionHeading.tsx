type Props = {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "center" | "left";
  eyebrowStyle?: "pill" | "bar";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  eyebrowStyle = "pill",
}: Props) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrowStyle === "pill" ? (
        <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.18em] text-indigo-200 uppercase">
          <span className="h-1 w-1 rounded-full bg-cyan-300" />
          {eyebrow}
        </span>
      ) : (
        <span
          className={`inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-cyan-300 uppercase ${
            centered ? "justify-center" : ""
          }`}
        >
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-cyan-400" />
          {eyebrow}
          <span
            className={`h-px w-8 bg-gradient-to-l from-transparent to-cyan-400 ${
              centered ? "" : "hidden"
            }`}
          />
        </span>
      )}
      <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]">
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base leading-relaxed text-slate-300 sm:text-lg ${centered ? "mx-auto" : ""}`}>
          {description}
        </p>
      )}
    </div>
  );
}
