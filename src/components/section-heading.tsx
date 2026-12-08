import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  body?: string;
  align?: "start" | "center";
  as?: "h1" | "h2";
  children?: ReactNode;
};

/**
 * Shared section header. The eyebrow, the title and the optional lead
 * paragraph always follow the same rhythm across the whole site.
 */
export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "start",
  as: Tag = "h2",
  children,
}: SectionHeadingProps) {
  return (
    <div
      className={`flex flex-col gap-4 ${
        align === "center" ? "items-center text-center" : "items-start"
      }`}
    >
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <Tag
        className={`heading-display text-3xl text-navy-900 sm:text-4xl dark:text-ink-50 ${
          align === "center" ? "max-w-3xl" : "max-w-2xl"
        }`}
      >
        {title}
      </Tag>
      {body ? (
        <p
          className={`text-base leading-relaxed text-ink-600 dark:text-ink-300 ${
            align === "center" ? "max-w-2xl" : "max-w-2xl"
          }`}
        >
          {body}
        </p>
      ) : null}
      {children}
    </div>
  );
}
