"use client";

import "./globals.css";
import Link from "next/link";
import { ShieldCheck, Menu, X, ArrowRight } from "lucide-react";
import { useState } from "react";

export default function RootLayout({ children }) {
  const [open, setOpen] = useState(false);

  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-gradient-to-br from-indigo-100 via-white to-emerald-100 text-gray-900">

        {/* ================= ULTRA PREMIUM NAVBAR ================= */}
<header className="sticky top-0 z-50">
  <div className="relative bg-gradient-to-r from-indigo-700 via-indigo-600 to-violet-700">

    {/* glass layer */}
    <div className="absolute inset-0 bg-white/5 backdrop-blur-xl" />

    <div className="relative max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

      {/* BRAND */}
      <Link
        href="/"
        className="flex items-center gap-3 font-extrabold text-xl text-white tracking-tight group"
      >
        <span className="
          h-11 w-11 rounded-2xl
          bg-white/15
          flex items-center justify-center
          shadow-inner
          group-hover:scale-105
          transition
        ">
          <ShieldCheck size={22} />
        </span>

        <span className="leading-none">
          True
          <span className="text-indigo-200 group-hover:text-white transition">
            Scan
          </span>
        </span>
      </Link>

      {/* DESKTOP NAV */}
      <nav className="hidden md:flex items-center gap-1 text-sm font-semibold">
        {[
          { name: "How it Works", href: "/how-it-works" },
          { name: "History", href: "/history" },
        ].map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="
              relative px-4 py-2 rounded-xl
              text-indigo-100
              hover:text-white
              transition
              after:absolute after:left-1/2 after:-bottom-1
              after:h-[2px] after:w-0
              after:bg-white
              after:rounded-full
              after:transition-all
              hover:after:w-6 hover:after:left-[calc(50%-12px)]
            "
          >
            {item.name}
          </Link>
        ))}

        {/* CTA */}
        <Link
          href="/verify"
          className="
            ml-4 px-6 py-2.5 rounded-xl
            bg-white text-indigo-700
            font-bold
            shadow-lg
            hover:scale-[1.06]
            hover:shadow-xl
            active:scale-95
            transition-all
          "
        >
          Verify
        </Link>
      </nav>

      {/* MOBILE BUTTON */}
      <button
        className="
          md:hidden text-white
          p-2 rounded-xl
          hover:bg-white/10
          transition
        "
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={26} /> : <Menu size={26} />}
      </button>
    </div>

    {/* MOBILE MENU */}
    <div
      className={`
        md:hidden overflow-hidden transition-all duration-300
        ${open ? "max-h-96" : "max-h-0"}
      `}
    >
      <div className="bg-white/95 backdrop-blur-xl border-t border-gray-200 px-6 py-6 space-y-4 text-sm font-semibold text-gray-800">
        <Link href="/how-it-works" onClick={() => setOpen(false)} className="block">
          How it Works
        </Link>
        <Link href="/history" onClick={() => setOpen(false)} className="block">
          History
        </Link>
        <Link
          href="/verify"
          onClick={() => setOpen(false)}
          className="
            mt-3 inline-flex items-center justify-center gap-2
            w-full px-6 py-3 rounded-xl
            bg-gradient-to-r from-indigo-600 to-violet-600
            text-white font-bold shadow-lg
            hover:scale-105 transition
          "
        >
          Verify Product <ArrowRight size={16} />
        </Link>
      </div>
    </div>

    {/* bottom glow line */}
    <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-white/40 to-transparent" />
  </div>
</header>


        {/* ================= PAGE CONTENT ================= */}
        <main className="flex-1">{children}</main>

        {/* ================= ULTRA PREMIUM FOOTER ================= */}
        {/* ❌ mt-24 REMOVED */}
        <footer className="relative overflow-hidden">

          {/* background glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-200/60 via-white to-emerald-200/60" />
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-indigo-400/20 rounded-full blur-3xl animate-pulse" />

          <div className="relative bg-white/70 backdrop-blur-2xl">
            <div className="max-w-7xl mx-auto px-6 py-20">

              {/* Brand Block */}
              <div className="flex flex-col items-center text-center gap-6">
                <div className="flex items-center gap-3">
                  <span className="h-14 w-14 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center shadow-xl">
                    <ShieldCheck size={26} className="text-white" />
                  </span>
                  <span className="text-3xl font-extrabold tracking-tight text-gray-900">
                    True<span className="text-indigo-600">Scan</span>
                  </span>
                </div>

                <p className="max-w-2xl text-base md:text-lg text-gray-600 leading-relaxed">
                  A next-generation product authentication platform built on
                  <span className="font-semibold text-indigo-600">
                    {" "}blockchain-backed trust
                  </span>{" "}
                  and real-world physical verification to eliminate counterfeit goods.
                </p>

                {/* Trust Pills */}
                <div className="flex flex-wrap justify-center gap-3 mt-2">
                  {[
                    "Blockchain Secured",
                    "Tamper-Proof",
                    "Multi-Layer Verification",
                    "Enterprise Ready",
                  ].map((item) => (
                    <span
                      key={item}
                      className="
                        px-5 py-2 rounded-full
                        text-xs md:text-sm font-semibold
                        bg-indigo-50 text-indigo-600
                        border border-indigo-100
                        hover:scale-105 hover:bg-indigo-100
                        transition-all duration-300
                      "
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Soft Divider */}
              <div className="my-14 h-px bg-gradient-to-r from-transparent via-gray-300/70 to-transparent" />

              {/* Bottom Bar */}
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
                <p>© {new Date().getFullYear()} TrueScan. All rights reserved.</p>
                <p>Built with Blockchain · Designed for Trust & Transparency</p>
              </div>

            </div>
          </div>
        </footer>

      </body>
    </html>
  );
}
