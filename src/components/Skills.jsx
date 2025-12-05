import React from "react";

export default function Skills() {
  const frontend = [
    "HTML5",
    "CSS3",
    "Bootstrap",
    "Tailwind CSS",
    "Material UI",
    "JavaScript (ES6+)",
    "React.js",
  ];

  const backend = ["Node.js", "NPM (Beginner)"];
  const tools = ["VS Code", "GitHub", "Power BI", "Excel"];
  const core = [
    "Responsive Design",
    "Problem Solving",
    "Debugging",
    "Version Control",
    "UI Optimization",
  ];

  return (
    <section id="skills" className="py-20 px-6 bg-white text-black">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6">Technical Skills</h2>

        <div className="grid md:grid-cols-2 gap-6 text-left">
      
          <div className="p-6 bg-gray-100 rounded-2xl border border-gray-300 shadow">
            <h3 className="font-semibold mb-3">Frontend Technologies</h3>
            <div className="flex flex-wrap gap-2">
              {frontend.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1 bg-white border border-gray-300 rounded text-sm text-gray-700"
                >
                  {s}
                </span>
              ))}
            </div>

            <h3 className="font-semibold mt-6 mb-2">Backend / Building</h3>
            <div className="flex flex-wrap gap-2">
              {backend.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1 bg-white border border-gray-300 rounded text-sm text-gray-700"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

         
          <div className="p-6 bg-gray-100 rounded-2xl border border-gray-300 shadow">
            <h3 className="font-semibold mb-3">Development Tools</h3>
            <p className="text-sm text-gray-700">{tools.join(", ")}</p>

            <h3 className="font-semibold mt-6 mb-2">Core Skills</h3>
            <p className="text-sm text-gray-700">{core.join(", ")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
