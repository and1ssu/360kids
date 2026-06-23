"use client";

import { useEffect, useState } from "react";
import { site, finalCta } from "@/lib/content";

export default function StickyCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={
        "fixed inset-x-0 bottom-0 z-50 transition-all duration-300 " +
        (show
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-full opacity-0")
      }
    >
      <div className="mx-auto mb-3 w-[min(92%,42rem)] rounded-full bg-ink/95 p-2 pl-5 shadow-playful ring-1 ring-white/10 backdrop-blur">
        <div className="flex items-center justify-between gap-3">
          <div className="hidden sm:block">
            <p className="text-sm font-bold text-white">{site.name}</p>
            <p className="text-xs text-white/60">
              {finalCta.price} · {finalCta.installment}
            </p>
          </div>
          <p className="text-sm font-bold text-white sm:hidden">
            {finalCta.price}{" "}
            <span className="font-normal text-white/60">
              · {finalCta.installment}
            </span>
          </p>
          <a
            href={site.checkoutUrl}
            className="inline-flex flex-none items-center justify-center rounded-full bg-gradient-to-r from-sunny-500 to-berry-500 px-5 py-3 font-display text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
          >
            Garantir acesso
          </a>
        </div>
      </div>
    </div>
  );
}
