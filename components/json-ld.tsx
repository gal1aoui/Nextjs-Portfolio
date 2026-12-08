/**
 * Server-rendered schema.org block. "<" is escaped so content written in a
 * post or a translation can never close the script element early.
 */
export default function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
      type="application/ld+json"
    />
  );
}
