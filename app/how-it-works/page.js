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
  const layers = [
    {
      icon: <Lock size={28} />,
      title: "Secure Code Check",
      desc: "Verifies the internal encrypted product code to detect packaging tampering or duplication attempts.",
      strength: "95%",
    },
    {
      icon: <Scale size={28} />,
      title: "Weight Consistency",
      desc: "Detects material substitution or internal changes through precision weight fingerprint validation.",
      strength: "92%",
    },
    {
      icon: <Camera size={28} />,
      title: "Visual Authenticity",
      desc: "Validates appearance, texture, and design alignment against the manufacturer’s original blueprint.",
      strength: "97%",
    },
  ];

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#064e3b] text-white px-6 py-32 overflow-hidden">

      {/* ===== Animated Background Glow ===== */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.35, 0.2] }}
        transition={{ duration: 18, repeat: Infinity }}
        className="absolute -top-60 -left-60 w-[700px] h-[700px] bg-indigo-600 rounded-full blur-[140px]"
      />
      <motion.div
        animate={{ scale: [1, 1.25, 1], opacity: [0.2, 0.35, 0.2] }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute -bottom-60 -right-60 w-[700px] h-[700px] bg-emerald-500 rounded-full blur-[140px]"
      />

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* ===== HERO ===== */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-28"
        >
          <div className="mx-auto h-24 w-24 rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center shadow-[0_25px_80px_rgba(99,102,241,0.6)] mb-10">
            <ShieldCheck size={40} />
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">
            Multi-Layer <span className="text-indigo-400">Security Engine</span>
          </h1>

          <p className="mt-8 text-gray-400 max-w-3xl mx-auto text-lg leading-relaxed">
            TrueScan combines physical validation layers with blockchain-backed
            immutability to eliminate counterfeit risks across enterprise supply chains.
          </p>
        </motion.div>

        {/* ===== LAYERS ===== */}
        <div className="grid md:grid-cols-3 gap-14">

          {layers.map((layer, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
            >
              <Tilt tiltMaxAngleX={8} tiltMaxAngleY={8} scale={1.02}>
                <div className="relative group">

                  {/* Glow Border */}
                  <div className="absolute -inset-[1px] rounded-[2.5rem] bg-gradient-to-br from-indigo-500 to-emerald-400 opacity-30 blur-md group-hover:opacity-60 transition" />

                  {/* Glass Card */}
                  <div className="relative bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-10 shadow-2xl transition-all duration-500 flex flex-col justify-between h-[380px]">

                    {/* Top Section */}
                    <div>
                      <div className="h-14 w-14 rounded-xl bg-white/10 flex items-center justify-center mb-6 text-indigo-400">
                        {layer.icon}
                      </div>

                      <h3 className="text-xl font-semibold tracking-tight leading-snug mb-4 min-h-[48px]">
                        {layer.title}
                      </h3>

                      <p className="text-gray-400 text-sm leading-relaxed">
                        {layer.desc}
                      </p>
                    </div>

                    {/* Bottom Security Indicator */}
                    <div>
                      <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden mt-8">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: layer.strength }}
                          transition={{ duration: 1.2 }}
                          className="h-2 bg-gradient-to-r from-indigo-500 to-emerald-400"
                        />
                      </div>

                      <div className="text-xs text-gray-500 mt-2">
                        Detection Confidence: {layer.strength}
                      </div>
                    </div>

                  </div>
                </div>
              </Tilt>
            </motion.div>
          ))}

        </div>

        {/* ===== FINAL ENTERPRISE STATEMENT ===== */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="mt-32 text-center max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-3 text-indigo-400 font-semibold mb-6">
            <Layers size={18} />
            Enterprise Counterfeit Defense Infrastructure
          </div>

          <p className="text-gray-300 text-lg leading-relaxed">
            Traditional QR, NFC, and serial systems can be cloned.  
            <span className="text-indigo-400 font-semibold">
              {" "}TrueScan validates physical reality itself.
            </span>
          </p>

          <p className="mt-4 text-gray-500 text-sm">
            Built for luxury brands, pharmaceuticals, electronics,
            regulated industries, and high-value global logistics.
          </p>
        </motion.div>

      </div>
    </div>
  );
}
