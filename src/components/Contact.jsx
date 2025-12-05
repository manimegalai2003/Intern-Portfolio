import { useState } from "react";
import React from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    const response = await fetch(
      "https://formsubmit.co/venkateshkumar0403@gmail.com",
      {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      }
    );

    if (response.ok) {
      setSent(true);
      e.target.reset();
      setTimeout(() => setSent(false), 3000);
    }
  };

  return (
    <section id="contact" className="py-20 px-6 bg-white text-black">
      <div className="max-w-xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-8">Contact Me</h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 bg-gray-100 p-8 rounded-2xl border border-gray-300 shadow"
        >
          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="_template" value="table" />

          <input
            type="text"
            name="name"
            required
            placeholder="Your Name"
            className="w-full p-3 rounded-lg bg-white text-black border border-gray-300 outline-none"
          />

          <input
            type="email"
            name="email"
            required
            placeholder="Your Email"
            className="w-full p-3 rounded-lg bg-white text-black border border-gray-300 outline-none"
          />

          <textarea
            name="message"
            rows="4"
            required
            placeholder="Your Message"
            className="w-full p-3 rounded-lg bg-white text-black border border-gray-300 outline-none"
          ></textarea>

          <button
            type="submit"
            className="w-full py-3 bg-purple-600 hover:bg-purple-700 
            rounded-lg font-semibold text-white transition"
          >
            Send Message
          </button>

          {sent && (
            <p className="text-green-600 mt-2 font-medium">
              Message sent successfully!
            </p>
          )}
        </form>

        <p className="mt-6 text-gray-600 text-sm">
          You can also email me at:
          <span className="text-purple-700 font-medium">
            {" "}
            venkateshkumar0403@gmail.com
          </span>
        </p>
      </div>
    </section>
  );
}
