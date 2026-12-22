"use client";
import { site } from "@/lib/site";
export default function FloatingContact() {
  if (!site.whatsapp) return null;
  return (
    <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hi RC Tech Solutions, I’d like to discuss a project.")}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
      onClick={() => (window as any).dataLayer?.push({ event: "whatsapp_click" })}
      className="max-md:hidden fixed bottom-6 left-6 z-50 flex items-center gap-3 rounded-full bg-[#1FA855] px-5 py-3 text-sm text-white shadow-xl transition hover:scale-105">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.300-5-4.500-.2-.2-1.200-1.600-1.200-3s.7-2.100 1-2.400c.2-.3.500-.3.700-.3h.5c.2 0 .4 0 .6.500l.9 2.100c.1.200.1.400 0 .600l-.3.500-.4.400c-.1.200-.3.300-.1.600.2.300.8 1.300 1.700 2.100 1.200 1 2.100 1.300 2.400 1.500.3.100.5.100.6-.1l.9-1.100c.2-.3.400-.2.700-.1l2 1c.3.100.5.200.5.300.1.200.1.800-.1 1.500Z" /></svg>
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
