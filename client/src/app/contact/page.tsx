"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [summary, setSummary] = useState("");
  const [timeline, setTimeline] = useState("2–4 weeks");
  const [budget, setBudget] = useState("Under $2k");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project Inquiry — ${name || "Ksemavi5"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nTimeline: ${timeline}\nBudget: ${budget}\n\nProject Summary:\n${summary}`
    );
    window.location.href = `mailto:satyamdiwaker863@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#141312]">
      <Navbar />
      <main className="mx-auto max-w-[1400px] px-6 py-20 md:px-12">
        <p className="font-mono mb-4 text-xs tracking-widest text-[#68645D] uppercase">
          Contact
        </p>
        <h1 className="font-serif mb-16 text-5xl tracking-tight md:text-7xl">
          Start a project.
        </h1>

        <div className="grid grid-cols-1 gap-12 border-t border-[#D8D3C8] pt-12 lg:grid-cols-12">
          <form onSubmit={handleSubmit} className="space-y-6 lg:col-span-7">
            <div>
              <label className="font-mono mb-2 block text-xs text-[#68645D] uppercase">
                Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-[#D8D3C8] bg-[#F7F5F0] px-4 py-3 text-sm text-[#141312] outline-none focus:border-[#141312]"
              />
            </div>

            <div>
              <label className="font-mono mb-2 block text-xs text-[#68645D] uppercase">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-[#D8D3C8] bg-[#F7F5F0] px-4 py-3 text-sm text-[#141312] outline-none focus:border-[#141312]"
              />
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label className="font-mono mb-2 block text-xs text-[#68645D] uppercase">
                  Timeline
                </label>
                <select
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="w-full border border-[#D8D3C8] bg-[#F7F5F0] px-4 py-3 text-sm text-[#141312] outline-none focus:border-[#141312]"
                >
                  <option>1–2 weeks</option>
                  <option>2–4 weeks</option>
                  <option>6–12 weeks</option>
                  <option>Ongoing retainer</option>
                </select>
              </div>

              <div>
                <label className="font-mono mb-2 block text-xs text-[#68645D] uppercase">
                  Budget Range
                </label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full border border-[#D8D3C8] bg-[#F7F5F0] px-4 py-3 text-sm text-[#141312] outline-none focus:border-[#141312]"
                >
                  <option>Under $2k</option>
                  <option>$2k – $5k</option>
                  <option>$5k – $15k</option>
                  <option>$15k+</option>
                </select>
              </div>
            </div>

            <div>
              <label className="font-mono mb-2 block text-xs text-[#68645D] uppercase">
                Project Summary
              </label>
              <textarea
                rows={5}
                required
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                className="w-full border border-[#D8D3C8] bg-[#F7F5F0] px-4 py-3 text-sm text-[#141312] outline-none focus:border-[#141312]"
              />
            </div>

            <button
              type="submit"
              className="border border-[#141312] bg-[#141312] px-6 py-3 font-mono text-xs font-medium tracking-wider text-[#F7F5F0] uppercase transition-colors hover:border-[#FF4D00] hover:bg-[#FF4D00]"
            >
              Send inquiry ↗
            </button>
          </form>

          <aside className="border-t border-[#D8D3C8] pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
            <h2 className="font-mono mb-4 text-xs font-bold tracking-widest uppercase">
              Direct Contact
            </h2>
            <div className="space-y-3 font-mono text-xs text-[#68645D]">
              <p className="text-[#141312]">Satyam Diwaker</p>
              <p>
                <a href="tel:+91997161338" className="hover:text-[#FF4D00]">
                  +91 997161338
                </a>
              </p>
              <p>
                <a
                  href="mailto:satyamdiwaker863@gmail.com"
                  className="hover:text-[#FF4D00]"
                >
                  satyamdiwaker863@gmail.com
                </a>
              </p>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}
