 import React, { useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const leftBottomFaqs = [
  {
    question: "What if I need to cancel or reschedule?",
    answer:
      "You can cancel or reschedule your session by informing us at least 24 hours in advance to avoid any cancellation charges.",
  },
  {
    question: "Do you provide therapy for children or teens?",
    answer:
      "Yes, we offer therapy for children and adolescents, including emotional, behavioral, academic, and family-related concerns.",
  },
];

const rightFaqs = [
  {
    question: "Do I need any special equipment?",
    answer:
      "No special equipment is required. A phone, tablet, or computer with a stable internet connection is enough.",
  },
  {
    question: "What issues can I discuss in therapy?",
    answer:
      "You can discuss anxiety, depression, stress, trauma, relationship issues, self-esteem, or any emotional difficulty.",
  },
  {
    question: "Can I take therapy from outside the country?",
    answer:
      "Yes, online therapy allows you to attend sessions from anywhere in the world with a private space and internet access.",
  },
  {
    question: "How long is each session?",
    answer:
      "Each therapy session usually lasts between 45 to 60 minutes.",
  },
  {
    question: "Is everything I share confidential?",
    answer:
      "Yes, all sessions are strictly confidential except in rare cases involving safety concerns.",
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleKeyDown = (event, index) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggle(index);
    }
  };

  return (
    <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16 px-4 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14">
        {/* LEFT SIDE */}
        <div className="flex flex-col justify-between">
          {/* Left Top Content */}
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-700 leading-relaxed max-w-md text-lg">
              Online counseling takes place through secure video calls. Once you
              book a session, you’ll receive a private link that works on your
              phone, tablet, or computer. Studies show online therapy can be just
              as effective as in-person sessions.
            </p>
          </div>

          {/* Left Bottom Questions */}
          <div className="mt-10 space-y-4">
            {leftBottomFaqs.map((faq, index) => (
              <div
                key={`left-${index}`}
                className="border border-gray-300 rounded-lg px-6 py-4 bg-white shadow-sm hover:shadow-md transition-shadow duration-300 cursor-pointer"
                onClick={() => toggle(`left-${index}`)}
                onKeyDown={(e) => handleKeyDown(e, `left-${index}`)}
                tabIndex={0}
                role="button"
                aria-expanded={openIndex === `left-${index}`}
                aria-controls={`faq-answer-left-${index}`}
              >
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-gray-900 text-lg">
                    {faq.question}
                  </span>
                  <span className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-400 transition-transform duration-300">
                    {openIndex === `left-${index}` ? (
                      <FiChevronUp className="text-gray-600" />
                    ) : (
                      <FiChevronDown className="text-gray-600" />
                    )}
                  </span>
                </div>
                {openIndex === `left-${index}` && (
                  <p
                    id={`faq-answer-left-${index}`}
                    className="mt-4 text-gray-600 leading-relaxed max-w-md animate-fade-in"
                  >
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE FAQ */}
        <div className="space-y-4">
          {rightFaqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-300 rounded-lg px-6 py-4 bg-white shadow-sm hover:shadow-md transition-shadow duration-300 cursor-pointer"
              onClick={() => toggle(index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              tabIndex={0}
              role="button"
              aria-expanded={openIndex === index}
              aria-controls={`faq-answer-${index}`}
            >
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-900 text-lg">
                  {faq.question}
                </span>
                <span className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-400 transition-transform duration-300">
                  {openIndex === index ? (
                    <FiChevronUp className="text-gray-600" />
                  ) : (
                    <FiChevronDown className="text-gray-600" />
                  )}
                </span>
              </div>
              {openIndex === index && (
                <p
                  id={`faq-answer-${index}`}
                  className="mt-4 text-gray-600 leading-relaxed max-w-md animate-fade-in"
                >
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;