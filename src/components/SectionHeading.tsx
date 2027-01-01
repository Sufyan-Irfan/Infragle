type Props = {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
}: Props) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <span className={`eyebrow ${dark ? "eyebrow-dark" : ""} ${centered ? "justify-center" : ""}`}>
        {eyebrow}
      </span>
      <h2
        className={`font-display mt-5 text-[2rem] leading-[1.08] font-semibold sm:text-[2.6rem] lg:text-[3rem] ${
          dark ? "text-on-dark" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-[17px] ${
            dark ? "text-muted-dark" : "text-muted"
          } ${centered ? "mx-auto" : ""}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
