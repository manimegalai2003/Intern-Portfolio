import React from "react";

export default function About() {
  return (
    <section id="about" className="py-20 px-6 bg-white text-black">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* LEFT — Contact Card */}
        <div className="flex justify-center">
          <div className="bg-gray-100 p-6 rounded-2xl border border-gray-300 shadow text-center">
            <h2 className="text-2xl font-semibold mb-2">K. Venkatesh Kumar</h2>
            <p className="text-sm text-gray-700">Frontend Developer</p>

            <div className="mt-4 text-sm text-gray-700">
              <p>📍 Anthiyur, Tamil Nadu, India</p>
              <p>📞 +91 95008 73866</p>
              <p>
                ✉️{" "}
                <a
                  className="text-blue-600 underline"
                  href="mailto:venkateshkumar0403@gmail.com"
                >
                  venkateshkumar0403@gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT — About Text */}
        <div>
          <h2 className="text-4xl font-bold mb-6">Professional Summary</h2>

          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Motivated and detail-oriented frontend developer with a strong
            foundation in HTML, CSS, JavaScript, React, and modern UI
            frameworks. Skilled at building responsive, user-friendly web
            interfaces and interactive layouts. Passionate about clean design,
            reusability, and continuously learning the latest web technologies.
          </p>

          <p className="text-lg text-gray-600 leading-relaxed">
            I focus on accessibility, performance, and maintainable
            component-driven UI. I enjoy converting design ideas into
            pixel-perfect, responsive interfaces and building reusable UI
            components.
          </p>
        </div>
      </div>
    </section>
  );
}
