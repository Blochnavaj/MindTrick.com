import React, { useState, useEffect } from "react";
import axios from "axios";
import { ChevronDown, MessageCircleQuestion } from "lucide-react";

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
      const res = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/faq`);
      const allFaqs = res.data.data;

      const left = allFaqs.filter((faq) => faq.category === "left");
      const right = allFaqs.filter((faq) => faq.category === "right");

      setLeftFaqs(left);
      setRightFaqs(right);
    } catch (error) {
      console.error("Failed to fetch FAQs", error);
    } finally {
      setLoading(false);
    }
  };

  const toggle = (id) => {
    setOpenIndex(openIndex === id ? null : id);
  };

  const FaqItem = ({ faq }) => {
    const isOpen = openIndex === faq._id;
    return (
      <div 
        className={`group bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
          isOpen 
          ? "border-indigo-200 shadow-md shadow-indigo-100/50" 
          : "border-slate-100 shadow-sm hover:border-indigo-100 hover:shadow-md cursor-pointer"
        }`}
      >
        <button
          onClick={() => toggle(faq._id)}
          className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 outline-none"
        >
          <span className={`text-[17px] font-semibold transition-colors ${isOpen ? "text-indigo-700" : "text-slate-800 group-hover:text-indigo-600"}`}>
            {faq.question}
          </span>
          <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen ? "bg-indigo-100 text-indigo-600 rotate-180" : "bg-slate-50 text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-500"}`}>
            <ChevronDown className="w-5 h-5" />
          </div>
        </button>
        
        <div 
          className={`grid transition-all duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100 pb-5" : "grid-rows-[0fr] opacity-0"}`}
        >
          <div className="overflow-hidden">
            <p className="px-6 text-slate-600 leading-relaxed">
              {faq.answer}
            </p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="bg-slate-50 py-24 px-6 relative overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-indigo-50/50 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* LEFT SIDE: Heading & Context */}
          <div className="lg:col-span-4 flex flex-col justify-start">
            <div className="sticky top-32">
              <div className="inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-700 font-semibold text-xs tracking-widest uppercase mb-6">
                <MessageCircleQuestion className="w-4 h-4" />
                Help Center
              </div>
              <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
                Frequently Asked <br className="hidden lg:block"/> Questions
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                Everything you need to know about our counseling services, pricing, and how video sessions work.
              </p>
              
              <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm hidden lg:block">
                <h4 className="font-bold text-slate-900 mb-2">Still have questions?</h4>
                <p className="text-sm text-slate-500 mb-4">Can't find the answer you're looking for? Please chat to our friendly team.</p>
                <a href="/contact" className="inline-flex items-center justify-center w-full px-4 py-3 bg-indigo-50 text-indigo-700 font-semibold rounded-xl hover:bg-indigo-100 hover:text-indigo-800 transition">
                  Contact Support
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: FAQs */}
          <div className="lg:col-span-8 flex flex-col md:flex-row gap-6 lg:gap-8">
            {loading ? (
              <div className="w-full space-y-4">
                 {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-20 bg-white border border-slate-100 rounded-2xl animate-pulse" />
                 ))}
              </div>
            ) : (
              <>
                 <div className="flex-1 space-y-4">
                    {leftFaqs.length === 0 && rightFaqs.length === 0 && (
                      <p className="text-slate-500 italic p-6 bg-white rounded-2xl border border-slate-100">No frequently asked questions available at the moment.</p>
                    )}
                    {leftFaqs.map((faq) => <FaqItem key={faq._id} faq={faq} />)}
                 </div>
                 <div className="flex-1 space-y-4">
                    {rightFaqs.map((faq) => <FaqItem key={faq._id} faq={faq} />)}
                 </div>
              </>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}

export default FAQ;