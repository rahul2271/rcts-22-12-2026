"use client";
import { useEffect, useState, type ReactNode } from "react";
/** Phones only: clips long copy behind a button. The text stays in the HTML; desktop always shows it all. */
export default function ReadMore({ children, label = "Read the full guide" }: { children: ReactNode; label?: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => { if (/^#g/.test(window.location.hash)) setOpen(true); }, []);
  return (
    <div>
      <div className={open ? "" : "max-md:max-h-[340px] max-md:overflow-hidden max-md:[mask-image:linear-gradient(#000_60%,transparent)]"}>{children}</div>
      <button type="button" className="btn mt-4 w-full justify-center md:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Show less" : label}</button>
    </div>
  );
}
