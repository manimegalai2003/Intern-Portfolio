import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiMail } from "react-icons/fi";
import React from "react";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center items-center text-center 
      px-6 bg-white text-black"
    >
      <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">
        K. Venkatesh Kumar
      </h1>

      <p className="mt-2 text-lg md:text-xl text-gray-700 max-w-2xl leading-relaxed">
        Frontend Developer — HTML, CSS, JavaScript, React & modern UI
        frameworks.
      </p>

      <p className="mt-6 max-w-2xl text-gray-600">
        Motivated and detail-oriented frontend developer with a strong
        foundation in modern UI technologies — building responsive,
        user-friendly interfaces.
      </p>

      <div className="flex gap-6 mt-6">
        <a
          href="#"
          target="_blank"
          rel="noreferrer"
          className="text-3xl text-gray-700 hover:text-purple-600 transition"
        >
          <FaGithub />
        </a>

        <a
          href="#"
          target="_blank"
          rel="noreferrer"
          className="text-3xl text-gray-700 hover:text-purple-600 transition"
        >
          <FaLinkedin />
        </a>

        <a
          href="mailto:venkateshkumar0403@gmail.com"
          className="text-3xl text-gray-700 hover:text-purple-600 transition"
        >
          <FiMail />
        </a>
      </div>

      <a
        href="#projects"
        className="mt-8 px-8 py-3 bg-purple-600 hover:bg-purple-700 transition 
        rounded-lg text-white font-semibold shadow-lg"
      >
        View Projects
      </a>
    </section>
  );
}
