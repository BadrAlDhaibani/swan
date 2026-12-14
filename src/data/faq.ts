import data from "../../content/faq.json";

/**
 * Questions and answers for the home page FAQ, stored in `content/faq.json`
 * (editable in Pages CMS under "FAQ"). An answer starting with "TODO" shows a
 * "To be added" marker; an empty answer hides that question.
 */

export type FaqItem = {
  question: string;
  answer?: string | null;
};

export const faq = data as FaqItem[];
