export interface FaqEntry {
  question: string;
  answer: string;
}

/** Native <details> accordion: works without JavaScript and for crawlers. */
export default function FaqList({ items }: { items: FaqEntry[] }) {
  return (
    <div className="divide-y divide-default-200 rounded-2xl border border-default-200">
      {items.map((entry) => (
        <details key={entry.question} className="group p-5">
          <summary className="cursor-pointer list-none font-semibold text-foreground marker:hidden">
            <span className="flex items-start justify-between gap-4">
              {entry.question}
              <span
                aria-hidden
                className="text-xl leading-none text-primary transition-transform group-open:rotate-45"
              >
                +
              </span>
            </span>
          </summary>
          <p className="mt-3 leading-relaxed text-default-600">
            {entry.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
