interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  italicAccent?: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  italicAccent,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-3xl ${alignment} mb-12`}>
      <p className="mb-3 font-mono text-xs tracking-[0.2em] text-[#EAAA00] uppercase">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl font-bold tracking-tight text-[#DDE3E8] sm:text-4xl lg:text-[2.85rem]">
        {title}{" "}
        {italicAccent && (
          <span className="font-serif-italic font-normal text-[#EAAA00]">
            {italicAccent}
          </span>
        )}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#9C948A] sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
