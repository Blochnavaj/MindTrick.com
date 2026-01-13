import React from "react";

const issues = [
  {
    title: "Depression",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600",
  },
  {
    title: "Anger Issues",
    image:
      "https://images.unsplash.com/photo-1590086782792-42dd2350140d?q=80&w=600",
  },
  {
    title: "Anxiety",
    image:
      "https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=600",
  },
];

function MentalHealthIssues() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top Tag */}
        <div className="flex justify-center mb-4">
          <span className="px-4 py-1 text-xs font-medium rounded-full bg-black text-white">
            # Issues
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-semibold text-center mb-14">
          Common Mental Health <br /> Issues We Address
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {issues.map((item, index) => (
            <div
              key={index}
              className="relative bg-[#f6f7f9] rounded-2xl p-4"
            >
              {/* Arrow Button */}
              <button
                className={`absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center
                ${index === 1 ? "bg-black text-white" : "bg-blue-500 text-white"}`}
              >
                →
              </button>

              {/* Image */}
              <div className="rounded-xl overflow-hidden mb-4">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-[260px] object-cover"
                />
              </div>

              {/* Title */}
              <p className="text-base font-medium text-gray-800">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default MentalHealthIssues;
