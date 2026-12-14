import { faq } from "@/data/faq";
import { isTodo } from "@/lib/placeholder";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { Todo } from "./Todo";

/** Home page FAQ. Questions with an empty answer are hidden; the section disappears when none are left. */
export function FaqSection() {
  const items = faq.filter((item) => item.question.trim() && item.answer?.trim());
  if (items.length === 0) return null;

  return (
    <section className="py-20 sm:py-28" aria-labelledby="faq-heading">
      <Container narrow>
        <div data-reveal>
          <SectionHeading
            id="faq-heading"
            eyebrow="FAQ"
            title={
              <>
                Good to <em>know</em>
              </>
            }
          />
        </div>

        <ul data-reveal className="mt-14 border-b border-taupe/50">
          {items.map((item) => (
            <li key={item.question} className="border-t border-taupe/50">
              <details className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 font-display text-xl sm:text-2xl [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <span
                    className="shrink-0 text-2xl leading-none text-gold transition-transform duration-300 group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-6 leading-relaxed text-espresso-soft">
                  {isTodo(item.answer) ? <Todo label="answer from the owner" /> : item.answer}
                </p>
              </details>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
