export default function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c").replace(/(\w)@(?=[\w-]+\.)/g, "$1\\u0040") }} />;
}
