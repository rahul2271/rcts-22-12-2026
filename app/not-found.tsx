import Link from "@/components/Link";
export default function NotFound() {
  return (
    <section className="container-x py-40 text-center">
      <p className="eyebrow mb-6">404</p>
      <h1 className="h-display text-5xl md:text-7xl">That page doesn’t exist.</h1>
      <Link href="/" className="btn btn-solid mt-12">Back home →</Link>
    </section>
  );
}
