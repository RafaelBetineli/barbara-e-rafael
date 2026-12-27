import { Reveal } from "./Reveal";
import { BotanicalCrest } from "./Ornaments";

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  subtitle?: string | undefined;
  align?: "center" | "left";
}

export function SectionTitle({ eyebrow, title, subtitle, align = "center" }: SectionTitleProps) {
  const alignCls = align === "center" ? "text-center items-center" : "text-left items-start";
  return (
    <Reveal className={`flex flex-col ${alignCls} gap-3 sm:gap-4 mb-7 sm:mb-12 md:mb-16`}>
      {eyebrow && (
        <span className="divider-gold">
          <span className="divider-gold-line" />
          <span>{eyebrow}</span>
          <span className="divider-gold-line" />
        </span>
      )}
      <h2 className="font-display text-[clamp(1.625rem,7vw,1.875rem)] sm:text-4xl md:text-5xl text-foreground text-balance max-w-3xl leading-[1.12]">
        {title}
      </h2>
      {subtitle && (
        <p className="text-muted-foreground text-[15px] sm:text-base md:text-lg max-w-2xl text-balance leading-relaxed">
          {subtitle}
        </p>
      )}
      {align === "center" && <BotanicalCrest className="hidden sm:block mt-1 opacity-75" />}
    </Reveal>
  );
}
