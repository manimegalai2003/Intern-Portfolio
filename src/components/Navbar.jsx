import React from "react";

export default function Navbar() {
  return (
    <nav className="w-full fixed top-0 left-0 bg-white border-b border-gray-300 shadow-sm z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-2xl font-bold text-purple-700">
          K. Venkatesh Kumar
        </h1>

        <ul className="hidden md:flex gap-8 text-gray-700 font-medium">
          <li>
            <a href="#home" className="hover:text-purple-600 transition">
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-purple-600 transition">
              Summary
            </a>
          </li>
          <li>
            <a href="#experience" className="hover:text-purple-600 transition">
              Experience
            </a>
          </li>
          <li>
            <a href="#projects" className="hover:text-purple-600 transition">
              Projects
            </a>
          </li>
          <li>
            <a href="#skills" className="hover:text-purple-600 transition">
              Skills
            </a>
          </li>
          <li>
            <a href="#education" className="hover:text-purple-600 transition">
              Education
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-purple-600 transition">
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
