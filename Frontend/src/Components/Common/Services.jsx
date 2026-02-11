import React from "react";
import { assets } from "../../assets/assets";

function Services() {
  return (
    <div className=" ">

      {/* 1. Individual Counseling */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-semibold text-gray-800 mb-4">
              Individual Counseling
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Individual counseling provides a safe, confidential environment where clients can explore personal challenges with a trained mental health professional. It allows individuals to understand emotional patterns, behaviors, and thought processes in a supportive setting.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Through personalized sessions, clients develop healthier coping strategies, improve self-awareness, and work toward positive life changes. It is highly effective for stress, anxiety, depression, trauma, and personal growth.
            </p>
         
          </div>
          <div className="md:w-1/2">
            <img
              src={assets.s1}
              alt="Individual Counseling"
              className="rounded-2xl shadow-lg w-full"
            />
          </div>
        </div>
      </section>

      {/* 2. Group Counseling */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row-reverse items-center gap-10">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-semibold text-gray-800 mb-4">
              Group Counseling
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Group counseling creates a shared therapeutic space where individuals facing similar challenges come together under professional guidance. It fosters understanding, shared experiences, and emotional support.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Participants learn from others, build communication skills, and gain confidence in expressing themselves. This approach is beneficial for grief, anxiety, relationship concerns, and personal development.
            </p>
        
          </div>
          <div className="md:w-1/2">
            <img
              src={assets.s2}
              alt="Group Counseling"
              className="rounded-2xl shadow-lg w-full"
            />
          </div>
        </div>
      </section>

      {/* 3. Family & Couple Counseling */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-semibold text-gray-800 mb-4">
              Family & Couple Counseling
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Family and couple counseling focuses on improving communication, resolving conflicts, and strengthening relationships. It provides a structured setting to address misunderstandings and emotional disconnect.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Therapists help families and partners develop empathy, rebuild trust, and create healthier relationship patterns. It supports long-term relationship stability and emotional harmony.
            </p>
             
          </div>
          <div className="md:w-1/2">
            <img
              src= {assets.s3}
              alt="Family Counseling"
              className="rounded-2xl shadow-lg w-full"
            />
          </div>
        </div>
      </section>

      {/* 4. Career & Academic Counseling */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row-reverse items-center gap-10">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-semibold text-gray-800 mb-4">
              Career & Academic Counseling
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Career and academic counseling helps individuals clarify goals, manage academic stress, and make informed career decisions. It supports students and professionals in navigating transitions confidently.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              With expert guidance, clients identify strengths, overcome performance anxiety, and build practical strategies for long-term professional growth and success.
            </p>
          
          </div>
          <div className="md:w-1/2">
            <img
              src={assets.s4}
              alt="Career Counseling"
              className="rounded-2xl shadow-lg w-full"
            />
          </div>
        </div>
      </section>

      {/* 5. Workplace Mental Health Service */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-semibold text-gray-800 mb-4">
              Workplace Mental Health Service
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Workplace mental health services focus on reducing stress, preventing burnout, and improving overall employee well-being. Organizations benefit from structured programs that support emotional resilience.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              These services enhance productivity, communication, and workplace harmony while promoting a culture of psychological safety and balance.
            </p>
             
          </div>
          <div className="md:w-1/2">
            <img
              src={assets.s5}
              alt="Workplace Mental Health"
              className="rounded-2xl shadow-lg w-full"
            />
          </div>
        </div>
      </section>

      {/* 6. Mental Health Assessment */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row-reverse items-center gap-10">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-semibold text-gray-800 mb-4">
              Mental Health Assessment
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Mental health assessments provide structured evaluations to understand emotional, behavioral, and psychological concerns. They help identify specific challenges and guide treatment planning.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Comprehensive assessments offer clarity and direction, ensuring individuals receive appropriate and personalized care for their mental well-being.
            </p>
        
          </div>
          <div className="md:w-1/2">
            <img
              src={assets.s6}
              alt="Mental Health Assessment"
              className="rounded-2xl shadow-lg w-full"
            />
          </div>
        </div>
      </section>

      {/* 7. Depression, Stress & Anxiety Counseling */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-semibold text-gray-800 mb-4">
              Depression, Stress & Anxiety Counseling
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              This specialized counseling focuses on managing symptoms of depression, chronic stress, and anxiety disorders. Clients learn to identify triggers and emotional patterns that impact daily life.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              With therapeutic guidance, individuals build resilience, regulate emotions, and develop practical coping strategies to regain control and improve overall well-being.
            </p>
           
          </div>
          <div className="md:w-1/2">
            <img
              src={assets.s7}
              alt="Depression Anxiety Counseling"
              className="rounded-2xl shadow-lg w-full"
            />
          </div>
        </div>
      </section>

    </div>
  );
}

export default Services;
