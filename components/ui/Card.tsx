import { ReactNode } from "react";
import { cn } from "@/lib/cn";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export default function Card({ children, className }: CardProps) {
  return (
    <div
      className={cn(
        "h-full rounded-4xl bg-white p-7 shadow-playful ring-1 ring-ink/5",
        className
      )}
    >
      {children}
    </div>
  );
}
