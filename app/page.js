"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { Float, Stars, OrbitControls } from "@react-three/drei";
import {
  ShieldCheck,
  Box,
  ScanLine,
  ArrowRight,
  MessageCircle,
  X,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import Lenis from "lenis";

export default function Home() {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "bot", text: "👋 Hi! I’m TrueScan AI. How can I help you?" },
  ]);
  const [input, setInput] = useState("");

  useEffect(() => {
    const lenis = new Lenis({ smooth: true });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }, []);

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg = { role: "user", text: input };
    let botReply = "I can help with verification, registration, or security info.";

    if (input.toLowerCase().includes("verify"))
      botReply = "To verify a product, go to the Verify page and enter the secret code.";
    if (input.toLowerCase().includes("register"))
      botReply = "Manufacturers can register products via the Admin Portal.";
    if (input.toLowerCase().includes("security"))
      botReply = "TrueScan uses multi-layer physical validation + blockchain immutability.";

    setMessages((prev) => [...prev, userMsg, { role: "bot", text: botReply }]);
    setInput("");
  };

  return (
    <div className="relative min-h-screen bg-[#050816] text-white overflow-hidden">

      {/* 3D BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        <Canvas>
          <Stars radius={100} depth={50} count={5000} factor={4} fade />
          <Float speed={2} rotationIntensity={2} floatIntensity={2}>
            <mesh>
              <sphereGeometry args={[1.5, 64, 64]} />
              <meshStandardMaterial color="#6366f1" emissive="#4f46e5" />
            </mesh>
          </Float>
          <ambientLight intensity={0.5} />
          <directionalLight position={[3, 3, 3]} />
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} />
        </Canvas>
      </div>

      {/* HERO */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-40 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="mx-auto h-28 w-28 rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center shadow-[0_0_100px_rgba(99,102,241,0.6)] mb-12"
        >
          <ShieldCheck size={52} />
        </motion.div>

        <h1 className="text-6xl md:text-7xl font-extrabold tracking-tight">
          True
          <span className="bg-gradient-to-r from-indigo-400 to-emerald-400 bg-clip-text text-transparent">
            Scan
          </span>
        </h1>

        <p className="mt-10 text-xl text-gray-300 max-w-3xl mx-auto">
          Multi-layer physical verification powered by blockchain-backed immutability.
        </p>

        <div className="mt-16 flex justify-center gap-6">
          <Link
            href="/verify"
            className="px-10 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 font-bold shadow-2xl"
          >
            Verify Product →
          </Link>

          <Link
            href="/admin"
            className="px-10 py-4 rounded-2xl bg-white/5 backdrop-blur border border-white/20 font-bold"
          >
            Manufacturer Portal
          </Link>
        </div>
      </section>

      {/* AI FLOAT BUTTON */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        onClick={() => setChatOpen(true)}
        className="fixed bottom-8 right-8 h-16 w-16 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 shadow-[0_0_40px_rgba(99,102,241,0.6)] flex items-center justify-center z-50"
      >
        <MessageCircle size={28} />
      </motion.button>

      {/* AI CHAT PANEL */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed bottom-24 right-8 w-96 rounded-3xl bg-white/5 backdrop-blur-3xl border border-white/10 shadow-2xl p-6 z-50"
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-indigo-400">TrueScan AI</h3>
              <button onClick={() => setChatOpen(false)}>
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="h-64 overflow-y-auto space-y-3 text-sm mb-4">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-xl ${
                    msg.role === "bot"
                      ? "bg-indigo-600/20 text-indigo-300"
                      : "bg-white/10 text-white text-right"
                  }`}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask something..."
                className="flex-1 px-4 py-2 rounded-xl bg-white/10 border border-white/10 text-white outline-none"
              />
              <button
                onClick={sendMessage}
                className="px-4 py-2 rounded-xl bg-indigo-600"
              >
                Send
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
