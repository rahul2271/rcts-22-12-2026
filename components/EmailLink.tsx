"use client";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

/** The address is filled in after load, so it is not sitting in the HTML for spam bots. */
export default function EmailLink({ className }: { className?: string }) {
  const [email, setEmail] = useState("");
  useEffect(() => setEmail(site.email), []);
  return <a href={email ? `mailto:${email}` : "/contact"} className={className}>{email || "Email us"}</a>;
}
