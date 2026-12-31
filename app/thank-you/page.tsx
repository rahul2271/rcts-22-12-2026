import type { Metadata } from "next";
import ThankYou from "@/components/ThankYou";
export const metadata: Metadata = { title: "Thank You: We Have Your Request", description: "Your request has been received. Here is what happens next, and how to make the first call faster.", robots: { index: false, follow: false }, alternates: { canonical: "/thank-you" } };
export default function Page() { return <ThankYou />; }
