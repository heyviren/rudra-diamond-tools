import type { ReactNode } from "react";

export function SectionHead({
  eyebrow,
  title,
  children,
  center = false,
  as: H = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
  center?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <div className={`section-head${center ? " section-head--center" : ""}`}>
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
      <H>{title}</H>
      {children && <p>{children}</p>}
    </div>
  );
}
