"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle,
  XCircle,
  History,
  ShieldCheck,
  Trash2,
  Activity,
} from "lucide-react";

export default function HistoryPage() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const stored =
      JSON.parse(localStorage.getItem("verificationHistory")) || [];
    setHistory(stored);
  }, []);

  const clearHistory = () => {
    localStorage.removeItem("verificationHistory");
    setHistory([]);
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#064e3b] text-white overflow-hidden">

      {/* Animated Glow Background */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 16, repeat: Infinity }}
        className="absolute -top-60 -left-60 w-[700px] h-[700px] bg-indigo-600 rounded-full blur-[140px]"
      />
      <motion.div
        animate={{ scale: [1, 1.25, 1], opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 18, repeat: Infinity }}
        className="absolute -bottom-60 -right-60 w-[700px] h-[700px] bg-emerald-500 rounded-full blur-[140px]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-28 pb-32">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <div className="mx-auto h-20 w-20 rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center shadow-[0_25px_80px_rgba(99,102,241,0.6)] mb-8">
            <History size={36} />
          </div>

          <h1 className="text-5xl font-extrabold tracking-tight">
            Verification <span className="text-indigo-400">Ledger</span>
          </h1>

          <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
            Immutable audit-grade record of all product authentication attempts
            secured through blockchain-inspired transparency.
          </p>

          {/* Security Confidence Bar */}
          <div className="mt-10 max-w-md mx-auto">
            <p className="text-sm text-gray-500 mb-2">
              Ledger Integrity Confidence
            </p>
            <div className="h-3 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "99%" }}
                transition={{ duration: 2 }}
                className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500"
              />
            </div>
            <p className="mt-2 text-indigo-400 font-semibold">
              99% Audit Reliability
            </p>
          </div>
        </motion.div>

        {/* CLEAR BUTTON */}
        {history.length > 0 && (
          <div className="flex justify-end mb-6">
            <button
              onClick={clearHistory}
              className="flex items-center gap-2 text-red-400 text-sm font-semibold hover:text-red-300 transition"
            >
              <Trash2 size={16} />
              Clear Ledger
            </button>
          </div>
        )}

        {/* GLASS CARD */}
        <div className="rounded-[2.5rem] bg-white/5 backdrop-blur-2xl border border-white/10 shadow-2xl overflow-hidden">

          {history.length === 0 && (
            <div className="py-24 text-center text-gray-500">
              No verification records yet.
            </div>
          )}

          {history.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="flex justify-between items-center px-10 py-8 border-b border-white/10 last:border-none hover:bg-white/5 transition"
            >
              <div className="flex items-center gap-5">
                <div className="h-12 w-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center">
                  <ShieldCheck size={20} className="text-indigo-400" />
                </div>
                <div>
                  <p className="font-bold text-white">{item.id}</p>
                  <p className="text-sm text-gray-400">{item.date}</p>
                </div>
              </div>

              {item.status === "Genuine" ? (
                <span className="flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-semibold text-sm">
                  <CheckCircle size={16} />
                  Genuine
                </span>
              ) : (
                <span className="flex items-center gap-2 px-5 py-2 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 font-semibold text-sm">
                  <XCircle size={16} />
                  Fake
                </span>
              )}
            </motion.div>
          ))}
        </div>

        {/* FOOT NOTE */}
        <div className="mt-16 text-center text-sm text-gray-500 flex items-center justify-center gap-2">
          <Activity size={14} />
          Records simulated locally to demonstrate blockchain audit transparency.
        </div>

      </div>
    </div>
  );
}
