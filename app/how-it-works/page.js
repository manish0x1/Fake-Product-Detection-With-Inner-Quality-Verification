"use client";

import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import {
  Lock,
  Scale,
  Camera,
  ShieldCheck,
  Layers,
} from "lucide-react";

export default function HowItWorks() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-indigo-100 via-white to-emerald-100 px-6 py-32 overflow-hidden">

      {/* ===== Ambient Motion Blobs ===== */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.35, 0.25] }}
        transition={{ duration: 14, repeat: Infinity }}
        className="absolute -top-48 -left-48 w-[600px] h-[600px] bg-indigo-400 rounded-full blur-[120px]"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.25, 0.35, 0.25] }}
        transition={{ duration: 16, repeat: Infinity }}
        className="absolute -bottom-48 -right-48 w-[600px] h-[600px] bg-emerald-400 rounded-full blur-[120px]"
      />

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* ===== HEADER ===== */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-32"
        >
          <div className="mx-auto h-24 w-24 rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center shadow-[0_25px_80px_rgba(79,70,229,0.45)] mb-10">
            <ShieldCheck className="text-white" size={42} />
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight">
            How <span className="text-indigo-600">TrueScan</span> Works
          </h1>

          <p className="mt-8 text-lg md:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed font-medium">
            A{" "}
            <span className="font-semibold text-indigo-600">
              multi-layer physical authentication system
            </span>{" "}
            designed to expose counterfeit attempts that traditional QR
            or barcode systems cannot detect.
          </p>
        </motion.div>

        {/* ===== 3D LAYERS ===== */}
        <div className="grid md:grid-cols-3 gap-16">

          {/* ===== LAYER 1 ===== */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <Tilt tiltMaxAngleX={8} tiltMaxAngleY={8}>
              <div className="relative bg-white/85 backdrop-blur-xl rounded-[2.5rem] p-12 shadow-2xl border border-gray-200 hover:shadow-[0_35px_120px_rgba(79,70,229,0.35)] transition">

                <div className="h-16 w-16 rounded-2xl bg-indigo-50 flex items-center justify-center mb-8">
                  <Lock className="text-indigo-600" size={30} />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-5">
                  Layer 1 — Secret Code Integrity
                </h3>

                <p className="text-gray-600 leading-relaxed text-lg">
                  An internal, manufacturer-controlled secret code verifies
                  that packaging has not been opened, replaced, or
                  reassembled after production.
                </p>
              </div>
            </Tilt>
          </motion.div>

          {/* ===== LAYER 2 ===== */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1 }}
          >
            <Tilt tiltMaxAngleX={8} tiltMaxAngleY={8}>
              <div className="relative bg-white/85 backdrop-blur-xl rounded-[2.5rem] p-12 shadow-2xl border border-gray-200 hover:shadow-[0_35px_120px_rgba(16,185,129,0.35)] transition">

                <div className="h-16 w-16 rounded-2xl bg-emerald-50 flex items-center justify-center mb-8">
                  <Scale className="text-emerald-600" size={30} />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-5">
                  Layer 2 — Weight Fingerprint
                </h3>

                <p className="text-gray-600 leading-relaxed text-lg">
                  Material substitution, dilution, or component swapping
                  introduces detectable weight deviation, even at
                  sub-gram levels.
                </p>
              </div>
            </Tilt>
          </motion.div>

          {/* ===== LAYER 3 ===== */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <Tilt tiltMaxAngleX={8} tiltMaxAngleY={8}>
              <div className="relative bg-white/85 backdrop-blur-xl rounded-[2.5rem] p-12 shadow-2xl border border-gray-200 hover:shadow-[0_35px_120px_rgba(99,102,241,0.35)] transition">

                <div className="h-16 w-16 rounded-2xl bg-indigo-50 flex items-center justify-center mb-8">
                  <Camera className="text-indigo-600" size={30} />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-5">
                  Layer 3 — Visual Signature
                </h3>

                <p className="text-gray-600 leading-relaxed text-lg">
                  Image-based inspection validates color, texture, and
                  design consistency against the manufacturer’s
                  original visual fingerprint.
                </p>
              </div>
            </Tilt>
          </motion.div>
        </div>

        {/* ===== FINAL IMPACT ===== */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="mt-36 text-center max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-3 text-indigo-600 font-semibold mb-6">
            <Layers size={18} />
            Enterprise-Grade Counterfeit Defense
          </div>

          <p className="text-base md:text-lg text-gray-700 font-medium leading-relaxed">
            By combining{" "}
            <span className="font-semibold text-indigo-600">
              physical verification layers
            </span>{" "}
            with blockchain-backed immutability, TrueScan detects counterfeit
            attacks that bypass traditional QR, NFC, and serial-number systems.
          </p>

          <p className="mt-4 text-sm text-gray-400 leading-relaxed">
            Designed for high-value products, regulated industries, and
            audit-ready supply chains.
          </p>
        </motion.div>

      </div>
    </div>
  );
}
 
