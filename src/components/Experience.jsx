import React from "react";

export default function Experience() {
  const experiences = [
    {
      role: "Site Engineer",
      company: "Rakuten Symphony Pvt. Ltd., Bengaluru",
      period: "Feb 2024 – Present",
      details:
        "Worked with cross-functional teams to improve technical workflows and reporting systems. Created automated data reports and dashboards using Power BI, and contributed to frontend design discussions for internal monitoring tools.",
    },
    {
      role: "MST Technician",
      company: "Wipro Pvt. Ltd., Coimbatore",
      period: "May 2021 – Jan 2024",
      details:
        "Handled data logging and maintenance reports using Excel. Applied problem-solving and debugging approaches relevant to web development workflows, enhancing documentation and efficiency.",
    },
  ];

  return (
    <section id="experience" className="py-20 px-6 bg-white text-black">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-10">Experience</h2>

        <div className="space-y-6">
          {experiences.map((e, idx) => (
            <div
              key={idx}
              className="p-6 bg-gray-100 rounded-2xl border border-gray-300 shadow"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-semibold">{e.role}</h3>
                  <p className="text-sm text-blue-700">{e.company}</p>
                </div>

                <div className="text-sm text-gray-600">{e.period}</div>
              </div>

              <p className="mt-3 text-gray-700 leading-relaxed">{e.details}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
