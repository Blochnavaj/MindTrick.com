 import React, { useState, useEffect } from "react";
import axios from "axios";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

function FAQ() {
  const [leftFaqs, setLeftFaqs] = useState([]);
  const [rightFaqs, setRightFaqs] = useState([]);
  const [openIndex, setOpenIndex] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFAQs();
  }, []);

  const fetchFAQs = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/faq");

      const allFaqs = res.data.data;

      // Separate by category
      const left = allFaqs.filter((faq) => faq.category === "left");
      const right = allFaqs.filter((faq) => faq.category === "right");

      setLeftFaqs(left);
      setRightFaqs(right);
      setLoading(false);
    } catch (error) {
      console.log("Failed to fetch FAQs", error);
      setLoading(false);
    }
  };

  const toggle = (id) => {
    setOpenIndex(openIndex === id ? null : id);
  };

  if (loading) {
    return (
      <div className="text-center py-20 text-gray-500">
        Loading FAQs...
      </div>
    );
  }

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
              phone, tablet, or computer.
            </p>
          </div>

          {/* Left FAQs */}
          <div className="mt-10 space-y-4">
            {leftFaqs.length === 0 ? (
              <p className="text-gray-500">No FAQs available.</p>
            ) : (
              leftFaqs.map((faq) => (
                <div
                  key={faq._id}
                  className="border border-gray-300 rounded-lg px-6 py-4 bg-white shadow-sm hover:shadow-md transition-shadow duration-300 cursor-pointer"
                  onClick={() => toggle(faq._id)}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-gray-900 text-lg">
                      {faq.question}
                    </span>
                    <span className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-400">
                      {openIndex === faq._id ? (
                        <FiChevronUp className="text-gray-600" />
                      ) : (
                        <FiChevronDown className="text-gray-600" />
                      )}
                    </span>
                  </div>

                  {openIndex === faq._id && (
                    <p className="mt-4 text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="space-y-4">
          {rightFaqs.length === 0 ? (
            <p className="text-gray-500">No FAQs available.</p>
          ) : (
            rightFaqs.map((faq) => (
              <div
                key={faq._id}
                className="border border-gray-300 rounded-lg px-6 py-4 bg-white shadow-sm hover:shadow-md transition-shadow duration-300 cursor-pointer"
                onClick={() => toggle(faq._id)}
              >
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-gray-900 text-lg">
                    {faq.question}
                  </span>
                  <span className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-400">
                    {openIndex === faq._id ? (
                      <FiChevronUp className="text-gray-600" />
                    ) : (
                      <FiChevronDown className="text-gray-600" />
                    )}
                  </span>
                </div>

                {openIndex === faq._id && (
                  <p className="mt-4 text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

export default FAQ;