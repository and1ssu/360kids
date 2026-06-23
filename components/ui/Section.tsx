import { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
};

export default function Section({ id, children, className }: SectionProps) {
  return (
    <section id={id} className={cn("relative py-16 sm:py-20 lg:py-28", className)}>
      {children}
    </section>
  );
}
