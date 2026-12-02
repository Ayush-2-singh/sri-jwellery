export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p className="eyebrow text-gold">
          <span className="h-px w-8 hairline" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <Tag className="mt-4 text-teal-900">{title}</Tag>
      {lead && (
        // Sans subtitle, not a lighter serif — the hierarchy must survive a cheap panel.
        <p className="mt-3 text-[15px] leading-relaxed text-muted md:text-base">{lead}</p>
      )}
    </div>
  );
}
