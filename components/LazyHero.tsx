"use client";
import dynamic from "next/dynamic";
export const HeroCanvas = dynamic(() => import("./HeroCanvas"), { ssr: false });
export const CodeFloaters = dynamic(() => import("./CodeFloaters"), { ssr: false });
export const HeroCode = dynamic(() => import("./HeroCode"), { ssr: false, loading: () => <div className="min-h-[340px] rounded-2xl bg-[#0B1020]" aria-hidden /> });
export const Terminal = dynamic(() => import("./Terminal"), { ssr: false, loading: () => <div className="min-h-[300px] rounded-2xl bg-[#0B1020]" aria-hidden /> });
export const ProcessStory = dynamic(() => import("./ProcessStory"), { ssr: false, loading: () => <div className="min-h-[400px]" aria-hidden /> });
