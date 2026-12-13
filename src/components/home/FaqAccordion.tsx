import { useState } from "react";
import { CaretDown, Question } from "@phosphor-icons/react";
import { BezelCard } from "@/components/ui/BezelCard";
import { Reveal } from "@/components/ui/Reveal";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export function FaqAccordion() {
  const faqs: FaqItem[] = [
    {
      id: "faq-1",
      question: "Where are Himroots berries harvested?",
      answer:
        "Every batch comes from wild Hippophae rhamnoides shrubs hand-foraged at 12,000+ feet across Ladakh and Spiti by partnered mountain collectives without chemical fertilizers.",
    },
    {
      id: "faq-2",
      question: "Does the pulp contain added sugar or preservatives?",
      answer:
        "Zero added sugar, fruit concentrates, or artificial sweeteners. Diluted 10 ml in 200 ml water, it tastes briskly tart from natural Vitamin C and flavonoids.",
    },
    {
      id: "faq-3",
      question: "Why does Omega-7 matter for skin and dry eyes?",
      answer:
        "Omega-7 (palmitoleic acid) is a rare botanical lipid that supports epithelial cell membranes, skin barrier hydration, and mucosal tissue moisture.",
    },
    {
      id: "faq-4",
      question: "Are batches lab-tested for heavy metals and microbes?",
      answer:
        "Yes. Independent ISO/NABL-accredited labs screen each batch for heavy metals, microbial safety, and active bioactive potency before dispatch.",
    },
    {
      id: "faq-5",
      question: "How should products be stored after opening?",
      answer:
        "Refrigerate liquid pulp after opening and finish within 60 days (shake before each pour). Keep softgel amber bottles in a cool, dry cabinet.",
    },
  ];

  const [openId, setOpenId] = useState<string | null>("faq-1");

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-12 sm:py-16 bg-[#0c0b0a] border-b border-white/[0.08]">
      <div className="max-w-4xl mx-auto px-4 sm:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-white">
                Common Questions
              </h2>
              <p className="text-[#d6cbbe] text-sm mt-1">
                Sourcing, dosage, storage, and lab testing basics.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={50}>
          <BezelCard variant="neutral">
            <div className="divide-y divide-white/[0.08]">
              {faqs.map((faq) => {
                const isOpen = openId === faq.id;
                const panelId = `${faq.id}-panel`;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      onClick={() => toggleFaq(faq.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="w-full py-4 px-5 sm:px-6 flex items-center justify-between text-left gap-4 hover:bg-white/[0.02] transition-colors duration-300"
                    >
                      <span className="text-sm sm:text-base font-serif font-bold text-white flex items-center gap-2.5">
                        <Question weight="light" className="w-4 h-4 text-[var(--color-primary)] shrink-0" aria-hidden="true" />
                        <span>{faq.question}</span>
                      </span>
                      <span
                        className={`w-7 h-7 rounded-full ring-1 flex items-center justify-center shrink-0 transition-transform duration-300 ${
                          isOpen
                            ? "rotate-180 bg-[var(--color-primary)] text-black ring-[var(--color-primary)]"
                            : "bg-white/[0.04] text-[var(--color-primary)] ring-white/15"
                        }`}
                      >
                        <CaretDown weight="light" className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </button>

                    {isOpen && (
                      <div
                        id={panelId}
                        className="px-5 sm:px-6 pb-5 pt-2 text-sm text-[#d6cbbe] leading-relaxed bg-black/25"
                      >
                        <p className="pl-6 max-w-[54ch]">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </BezelCard>
        </Reveal>
      </div>
    </section>
  );
}
