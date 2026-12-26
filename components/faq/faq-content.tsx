"use client";

import { useMemo, useState } from "react";

const categories = [
  "All questions",
  "About SEENRO",
  "Products & technology",
  "Businesses & partnerships",
  "Our vision",
] as const;

const questions = [
  {
    category: "About SEENRO",
    question: "What is SEENRO Technology?",
    answer:
      "SEENRO Technology is an emerging technology company founded in Sierra Leone. We aim to make technology more accessible and empower individuals, developers, businesses and institutions to build, operate and control their digital future.",
  },
  {
    category: "About SEENRO",
    question: "Where is SEENRO based?",
    answer:
      "SEENRO has its roots in Sierra Leone. Our starting point is the local technology ecosystem, while our ambition is to contribute to digital transformation across Africa and beyond.",
  },
  {
    category: "About SEENRO",
    question: "What does SEENRO mean by 'Foundations, not patchwork'?",
    answer:
      "It expresses our belief that digital products should be built on strong, dependable foundations rather than disconnected tools and unnecessary complexity. We want to make it easier for people to build, manage and grow their own digital systems.",
  },
  {
    category: "About SEENRO",
    question: "Who is SEENRO building for?",
    answer:
      "Our intended audiences include individuals and creators, software developers, startups, entrepreneurs, businesses, institutions and organisations that want to participate more fully in the digital economy.",
  },
  {
    category: "Products & technology",
    question: "What is SEENRO currently building?",
    answer:
      "Our work focuses on foundational technology infrastructure, developer tools, AI-powered creation tools, security-minded engineering and practical digital technology. These areas represent our development direction, not a claim that every product is already available.",
  },
  {
    category: "Products & technology",
    question: "What is SEENRO Core?",
    answer:
      "SEENRO Core is our foundational technology infrastructure initiative. Its direction is to provide building blocks that help developers and organisations create and operate digital products. It is under development; specific capabilities should not be considered publicly available until officially released.",
  },
  {
    category: "Products & technology",
    question: "Can I use SEENRO products today?",
    answer:
      "SEENRO products are under development. Availability depends on the individual product and its release status. Please contact us if you want to discuss access, collaboration or development updates.",
  },
  {
    category: "Products & technology",
    question: "Is SEENRO building AI-powered tools?",
    answer:
      "Yes. AI-powered creation is part of our development direction. We are interested in making it easier for people to turn ideas into useful digital products, while keeping responsible innovation, security and user control important.",
  },
  {
    category: "Products & technology",
    question: "Does SEENRO focus only on software developers?",
    answer:
      "No. Developers are an important audience, but our broader ambition includes individuals, creators, entrepreneurs, businesses and institutions. We want technology to be more accessible to people with different levels of technical experience.",
  },
  {
    category: "Businesses & partnerships",
    question: "Can businesses and institutions work with SEENRO?",
    answer:
      "We welcome conversations with businesses, institutions and organisations interested in technology, digital transformation, partnerships and practical ways to strengthen their digital capabilities. Any specific engagement depends on the scope and what we can responsibly deliver.",
  },
  {
    category: "Businesses & partnerships",
    question: "Does SEENRO accept partnership proposals?",
    answer:
      "Yes. We welcome relevant partnership and collaboration enquiries from developers, entrepreneurs, organisations and institutions. Please explain your proposal, objectives and the value you hope to create.",
  },
  {
    category: "Businesses & partnerships",
    question: "How can developers collaborate with SEENRO?",
    answer:
      "Developers interested in our mission can contact us to discuss technical collaboration, ideas, feedback and opportunities to contribute to the wider technology ecosystem.",
  },
  {
    category: "Businesses & partnerships",
    question: "How do I contact SEENRO?",
    answer:
      "You can email us at barrievhernor879@gmail.com or message us on WhatsApp at +232 70 284063. Please include enough context for us to understand your enquiry. Never send passwords, API keys or other confidential credentials.",
  },
  {
    category: "Our vision",
    question: "What is SEENRO's vision for Africa?",
    answer:
      "We want to contribute to an Africa where more people and organisations can create, own and shape digital technology. We believe accessible technology and strong digital foundations can support entrepreneurship, innovation, productivity and economic development.",
  },
  {
    category: "Our vision",
    question: "Why is SEENRO starting in Sierra Leone?",
    answer:
      "Sierra Leone is where our journey begins. We see an opportunity to contribute to the local technology ecosystem and help make useful digital tools and capabilities more accessible, while building with a wider African and international outlook.",
  },
  {
    category: "Our vision",
    question: "How can I follow SEENRO's journey?",
    answer:
      "Explore our website for information about our mission and development direction. You can also contact us directly to express interest in our work and future opportunities.",
  },
];

export function FaqContent() {
  const [activeCategory, setActiveCategory] = useState<string>("All questions");
  const [search, setSearch] = useState("");
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);

  const filteredQuestions = useMemo(() => {
    const query = search.trim().toLowerCase();

    return questions
      .map((item, index) => ({ ...item, index }))
      .filter((item) => {
        const matchesCategory =
          activeCategory === "All questions" ||
          item.category === activeCategory;

        const matchesSearch =
          !query ||
          item.question.toLowerCase().includes(query) ||
          item.answer.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query);

        return matchesCategory && matchesSearch;
      });
  }, [activeCategory, search]);

  return (
    <div>
      <div className="mx-auto max-w-3xl">
        <label
          htmlFor="faq-search"
          className="mb-3 block text-sm font-bold text-[#14251e]"
        >
          Search frequently asked questions
        </label>
        <div className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg text-[#718078]"
          >
            ⌕
          </span>
          <input
            id="faq-search"
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setOpenQuestion(null);
            }}
            placeholder="Search SEENRO, products, partnerships..."
            className="min-h-14 w-full rounded-2xl border border-[#dce7df] bg-white pl-12 pr-5 text-base text-[#14251e] outline-none transition placeholder:text-[#91a097] focus:border-[#087c54] focus:ring-4 focus:ring-[#087c54]/10"
          />
        </div>
      </div>

      <div
        role="group"
        className="mt-8 flex flex-wrap justify-center gap-2"
        aria-label="Filter questions by category"
      >
        {categories.map((category) => {
          const active = activeCategory === category;

          return (
            <button
              key={category}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setActiveCategory(category);
                setOpenQuestion(null);
              }}
              className={`rounded-full border px-4 py-2.5 text-sm font-semibold transition ${
                active
                  ? "border-[#087c54] bg-[#087c54] text-white"
                  : "border-[#e1e9e3] bg-white text-[#52635a] hover:border-[#087c54] hover:text-[#087c54]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="mx-auto mt-12 max-w-4xl">
        <p className="mb-5 text-sm text-[#718078]" aria-live="polite">
          {filteredQuestions.length}{" "}
          {filteredQuestions.length === 1 ? "question" : "questions"} found
        </p>

        {filteredQuestions.length > 0 ? (
          <div className="space-y-3">
            {filteredQuestions.map((item) => {
              const isOpen = openQuestion === item.index;

              return (
                <article
                  key={item.index}
                  className={`overflow-hidden rounded-2xl border bg-white transition ${
                    isOpen
                      ? "border-[#b9d9c5] shadow-[0_8px_30px_rgba(20,48,35,0.05)]"
                      : "border-[#e5ece7]"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${item.index}`}
                    onClick={() =>
                      setOpenQuestion(isOpen ? null : item.index)
                    }
                    className="flex min-h-20 w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-7"
                  >
                    <span>
                      <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.13em] text-[#087c54]">
                        {item.category}
                      </span>
                      <span className="text-base font-bold leading-7 text-[#14251e] sm:text-lg">
                        {item.question}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xl transition ${
                        isOpen
                          ? "rotate-45 bg-[#e8f5ec] text-[#087c54]"
                          : "bg-[#f3f7f4] text-[#63736a]"
                      }`}
                    >
                      +
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-answer-${item.index}`}
                      className="border-t border-[#edf1ee] px-5 pb-6 pt-5 sm:px-7"
                    >
                      <p className="text-[15px] leading-8 text-[#63736a]">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#dce7df] bg-white px-6 py-14 text-center">
            <h3 className="text-xl font-bold text-[#14251e]">
              No matching questions
            </h3>
            <p className="mt-3 text-[#63736a]">
              Try another search or choose a different category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveCategory("All questions");
                setOpenQuestion(0);
              }}
              className="mt-5 font-bold text-[#087c54] hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
