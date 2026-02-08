"use client";

import Link from "next/link";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Box,
  ScanLine,
  ArrowRight,
  Sparkles,
  Layers,
} from "lucide-react";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-indigo-50 via-white to-emerald-50 overflow-hidden">

      {/* ===== Animated Background Energy ===== */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.35, 0.25] }}
        transition={{ duration: 14, repeat: Infinity }}
        className="absolute -top-48 -left-48 w-[600px] h-[600px] bg-indigo-500 rounded-full blur-[120px]"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.25, 0.35, 0.25] }}
        transition={{ duration: 16, repeat: Infinity }}
        className="absolute -bottom-48 -right-48 w-[600px] h-[600px] bg-emerald-500 rounded-full blur-[120px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32">

        {/* ================= HERO ================= */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center max-w-4xl mx-auto mb-32"
        >
          <motion.div
            initial={{ scale: 0.6 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mx-auto h-24 w-24 rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center shadow-[0_25px_80px_rgba(79,70,229,0.5)] mb-10"
          >
            <ShieldCheck size={48} className="text-white" />
          </motion.div>

          <h1 className="text-6xl md:text-7xl font-extrabold text-gray-900 tracking-tight">
            True<span className="text-indigo-600">Scan</span>
          </h1>

          <p className="mt-10 text-xl md:text-2xl text-gray-700 leading-relaxed font-medium">
            A next-generation{" "}
            <span className="font-semibold text-indigo-600">
              multi-layer physical verification
            </span>{" "}
            system powered by blockchain to eliminate counterfeit risks
            across global supply chains.
          </p>

          {/* Trust strip */}
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            {[
              "Enterprise-Grade Security",
              "Tamper-Resistant Design",
              "Audit-Ready Architecture",
            ].map((item) => (
              <span
                key={item}
                className="px-6 py-2 rounded-full bg-white/80 backdrop-blur border border-gray-200 text-indigo-600 font-semibold shadow hover:scale-105 transition"
              >
                {item}
              </span>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 flex flex-wrap justify-center gap-6">
            <Link
              href="/verify"
              className="px-10 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold shadow-2xl hover:scale-110 transition"
            >
              Verify a Product
            </Link>
            <Link
              href="/admin"
              className="px-10 py-4 rounded-2xl bg-white border border-gray-200 text-gray-800 font-bold hover:bg-gray-50 transition"
            >
              Manufacturer Portal
            </Link>
          </div>
        </motion.div>

        {/* ================= FEATURE CARDS ================= */}
        <div className="grid md:grid-cols-2 gap-20">

          {/* Manufacturer */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <Tilt tiltMaxAngleX={8} tiltMaxAngleY={8}>
              <div className="relative rounded-[2.8rem] bg-white/85 backdrop-blur-xl border border-gray-200 shadow-2xl p-16 hover:shadow-[0_40px_120px_rgba(79,70,229,0.35)] transition">

                <Box size={52} className="text-indigo-600 mb-12" />

                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Manufacturer Authentication Engine
                </h2>

                <p className="text-gray-600 text-lg leading-relaxed mb-14">
                  Register genuine products using cryptographic identifiers,
                  physical fingerprints, and visual signatures — all immutably
                  anchored on blockchain infrastructure.
                </p>

                <div className="flex items-center text-indigo-600 font-semibold gap-3 text-lg">
                  Register Products <ArrowRight size={22} />
                </div>
              </div>
            </Tilt>
          </motion.div>

          {/* Consumer */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1 }}
          >
            <Tilt tiltMaxAngleX={8} tiltMaxAngleY={8}>
              <div className="relative rounded-[2.8rem] bg-white/85 backdrop-blur-xl border border-gray-200 shadow-2xl p-16 hover:shadow-[0_40px_120px_rgba(16,185,129,0.35)] transition">

                <ScanLine size={52} className="text-emerald-600 mb-12" />

                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Consumer Verification Interface
                </h2>

                <p className="text-gray-600 text-lg leading-relaxed mb-14">
                  Verify authenticity through a structured, multi-layer
                  inspection framework designed to detect substitution,
                  tampering, and counterfeit manipulation in real time.
                </p>

                <div className="flex items-center text-emerald-600 font-semibold gap-3 text-lg">
                  Verify Product <ArrowRight size={22} />
                </div>
              </div>
            </Tilt>
          </motion.div>
        </div>

        {/* ================= FINAL IMPACT ================= */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="mt-36 text-center max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-3 text-indigo-600 font-semibold mb-6">
            <Layers size={18} />
            Enterprise Trust Infrastructure
          </div>

          <p className="text-base md:text-lg text-gray-700 font-medium leading-relaxed">
            Built on{" "}
            <span className="font-semibold text-indigo-600">
              blockchain-backed immutability
            </span>{" "}
            to deliver transparency, traceability, and audit-grade verification
            for modern, high-risk supply chains.
          </p>

          <p className="mt-4 text-sm text-gray-400 leading-relaxed">
            Every verification event is cryptographically secured and aligned
            with enterprise compliance, regulatory, and audit standards.
          </p>
        </motion.div>

      </div>
    </div>
  );
}
