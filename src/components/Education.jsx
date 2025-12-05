import React from "react";

export default function Education() {
  return (
    <section id="education" className="py-20 px-6 bg-white text-black">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">Education</h2>

        <div className="space-y-8">
          <div className="p-6 bg-gray-100 rounded-2xl border border-gray-300 shadow">
            <h3 className="text-2xl font-semibold">
              K.S.R. College of Technology, Tamil Nadu
            </h3>
            <p className="text-blue-600 font-medium mt-1">
              B.E. in Mechanical Engineering
            </p>
            <p className="mt-2 text-gray-700">2017 – 2021</p>
          </div>

          <div className="p-6 bg-gray-100 rounded-2xl border border-gray-300 shadow">
            <h3 className="text-2xl font-semibold">
              Mangalam Higher Secondary School, Tamil Nadu
            </h3>
            <p className="text-blue-600 font-medium mt-1">
              Secondary Education
            </p>
            <p className="mt-2 text-gray-700">2016 – 2017</p>
          </div>
        </div>

        <div className="mt-8">
          <h3 className="font-semibold mb-2">Certifications</h3>
          <ul className="list-disc list-inside text-gray-700">
            <li>
              Web Development Fundamentals (HTML, CSS, JavaScript) — Online
              Course
            </li>
            <li>Power BI for Beginners — Data Visualization Training</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
