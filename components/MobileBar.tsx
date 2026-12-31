// "use client";
// import Link from "@/components/Link";
// import { useEffect, useState } from "react";
// import { site } from "@/lib/site";
// /** App-style quick actions pinned to the bottom on phones. Hides while a form is in view. */
// export default function MobileBar() {
//   const [show, setShow] = useState(false);
//   useEffect(() => {
//     let past = false, inForm = false; const upd = () => setShow(past && !inForm);
//     const onScroll = () => { past = window.scrollY > 420; upd(); };
//     const io = new IntersectionObserver((es) => { inForm = es.some((e) => e.isIntersecting); upd(); }, { threshold: 0.2 });
//     const watch = () => { io.disconnect(); document.querySelectorAll("#enquire, form").forEach((el) => io.observe(el)); };
//     watch(); const mo = new MutationObserver(watch); mo.observe(document.body, { childList: true, subtree: true });
//     window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
//     return () => { io.disconnect(); mo.disconnect(); window.removeEventListener("scroll", onScroll); };
//   }, []);
//   return (
//     <div className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink/95 px-3 pt-2.5 backdrop-blur-xl transition-transform duration-300 md:hidden ${show ? "translate-y-0" : "translate-y-full"}`} style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}>
//       <div className="flex gap-2">
//         <Link href="/start" className="btn btn-solid flex-1 justify-center !px-4 !py-3 text-sm">Get a quote →</Link>
//         <Link href="/audit" className="btn justify-center !px-4 !py-3 text-sm">Free audit</Link>
//         {site.whatsapp && <a href={`https://wa.me/${site.whatsapp}`} aria-label="WhatsApp" target="_blank" rel="noopener noreferrer" className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-xl bg-[#1FA855] text-white"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.900-4.300-5-4.500-.2-.2-1.200-1.600-1.200-3s.7-2.100 1-2.400c.2-.3.500-.3.700-.3h.5c.2 0 .4 0 .6.500l.9 2.100c.1.200.1.400 0 .6l-.3.500-.4.400c-.1.200-.3.300-.1.600.2.300.8 1.300 1.700 2.100 1.200 1 2.100 1.300 2.400 1.500.3.100.5.100.6-.1l.9-1.100c.2-.3.4-.2.7-.1l2 1c.3.100.5.200.5.300.1.200.1.800-.1 1.500Z" /></svg></a>}
//         {site.phone && <a href={`tel:${site.phone}`} aria-label="Call" className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-xl border border-line"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /></svg></a>}
//       </div>
//     </div>
//   );
// }
