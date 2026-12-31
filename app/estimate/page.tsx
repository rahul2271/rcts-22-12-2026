import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Estimator from "@/components/Estimator";

export const metadata: Metadata = { title: "Website & Software Cost Estimator", description: "Choose your country and project type to get an estimate or a written quote for a website, store, web app or CRM.", alternates: { canonical: "/estimate" } };
export default function Page() {
  return (<><PageHero eyebrow="Estimator" title="What will your *project cost?*" lead="Pick your country, project and size. We confirm the final price in writing." /><section className="container-x max-w-3xl pb-24"><Estimator /></section></>);
}
