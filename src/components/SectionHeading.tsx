type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left"
}: SectionHeadingProps) {
  return (
    <div
      className={
        align === "center"
          ? "mx-auto max-w-3xl text-center"
          : "max-w-3xl text-left"
      }
    >
      <p className="mb-4 text-sm uppercase text-accent">{eyebrow}</p>
      <h2 className="font-display text-4xl leading-tight text-ink text-balance md:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 max-w-prose text-base leading-8 text-muted md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
