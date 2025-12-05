import React from "react";

export default function Projects() {
  const projects = [
    {
      title: "Bloom Hotel Website",
      desc: "Recreated a responsive and visually consistent hotel booking website using semantic HTML and CSS to enhance accessibility and layout understanding.",
      link: "#",
    },
    {
      title: "OnePlus Store Website",
      desc: "Cloned the OnePlus official store UI using advanced CSS styling, layouts and animations to replicate a professional product showcase.",
      link: "#",
    },
    {
      title: "Online Course Platform",
      desc: "Developed a learning portal similar to Coursera where students can enrol and learn courses; used Bootstrap components for a responsive grid-based layout.",
      link: "#",
    },
  ];

  return (
    <section id="projects" className="py-20 px-6 bg-white text-black">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-10">Projects</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <div
              key={i}
              className="p-6 bg-gray-100 rounded-xl border border-gray-300 shadow"
            >
              <h3 className="text-2xl font-semibold">{p.title}</h3>
              <p className="mt-3 text-gray-700">{p.desc}</p>

              <a
                href={p.link}
                className="mt-4 inline-block text-sm text-purple-700 font-medium hover:text-purple-900"
              >
                Live / Repo →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
