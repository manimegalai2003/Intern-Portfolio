import React from "react";

export default function Footer() {
  return (
    <footer className="py-6 bg-gray-900 text-center text-white">
      © {new Date().getFullYear()} K. Venkatesh Kumar — All Rights Reserved
    </footer>
  );
}
