"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  CheckCircle,
  XCircle,
  UploadCloud,
} from "lucide-react";

export default function VerifyPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const product =
    mounted && typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("product"))
      : null;

  const [step, setStep] = useState(1);
  const [result, setResult] = useState(null);
  const [securityScore, setSecurityScore] = useState(0);
  const [reasons, setReasons] = useState([]);

  const [input, setInput] = useState({
    code: "",
    weight: "",
    image: null,
  });

  const verifyFinal = () => {
    let score = 0;
    const errors = [];

    if (!product) {
      errors.push("No manufacturer registration found");
    } else {
      if (input.code === product.secretCode) score += 40;
      else errors.push("Secret Code mismatch");

      if (Math.abs(Number(input.weight) - Number(product.weight)) <= 1)
        score += 30;
      else errors.push("Weight fingerprint mismatch");

      if (input.image) score += 30;
      else errors.push("Visual authentication missing");
    }

    setSecurityScore(score);

    if (score >= 90) {
      setResult("authentic");
    } else {
      setResult("fake");
      setReasons(errors);
    }
  };

  const inputClass =
    "w-full px-6 py-4 rounded-xl bg-white/5 backdrop-blur-2xl border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition";

  return (
    <div className="relative min-h-screen bg-[#050816] text-white overflow-hidden">

      {/* ===== Animated Mesh Grid ===== */}
      <div className="absolute inset-0 opacity-[0.06]">
        <div
          className="w-full h-full animate-gridMove"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Floating Gradient Orbs */}
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-indigo-600/30 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ scale: [1, 1.25, 1] }}
        transition={{ duration: 12, repeat: Infinity }}
        className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-emerald-500/30 rounded-full blur-3xl"
      />

      <div className="relative max-w-3xl mx-auto px-6 py-28">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-14"
        >
          <ShieldCheck size={50} className="mx-auto text-indigo-400 mb-4" />
          <h1 className="text-4xl font-extrabold">
            Multi-Layer Product Verification
          </h1>
          <p className="text-gray-400 mt-3">
            Enterprise-grade authentication powered by TrueScan
          </p>
        </motion.div>

        {/* GLASS CARD */}
        <div className="rounded-3xl bg-white/5 backdrop-blur-3xl border border-white/10 p-10 shadow-[0_40px_120px_rgba(0,0,0,0.6)]">

          {/* STEP INDICATOR */}
          {!result && (
            <div className="flex justify-center gap-4 mb-10">
              {[1, 2, 3].map((s) => (
                <motion.div
                  key={s}
                  animate={{ scale: step === s ? 1.2 : 1 }}
                  className={`h-3 w-3 rounded-full ${
                    step >= s
                      ? "bg-indigo-500 shadow-[0_0_15px_#6366f1]"
                      : "bg-white/20"
                  }`}
                />
              ))}
            </div>
          )}

          <AnimatePresence mode="wait">

            {/* RESULT VIEW */}
            {result && (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                {result === "authentic" ? (
                  <>
                    <CheckCircle size={70} className="mx-auto text-emerald-400 mb-4" />
                    <h2 className="text-3xl font-bold text-emerald-400">
                      Product Verified Genuine
                    </h2>
                  </>
                ) : (
                  <>
                    <XCircle size={70} className="mx-auto text-red-400 mb-4" />
                    <h2 className="text-3xl font-bold text-red-400">
                      Counterfeit Detected
                    </h2>
                    <ul className="mt-6 text-red-300 space-y-2">
                      {reasons.map((r, i) => (
                        <li key={i}>⚠ {r}</li>
                      ))}
                    </ul>
                  </>
                )}

                {/* Animated Circular Score */}
                <div className="mt-10 relative w-32 h-32 mx-auto">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="50%"
                      cy="50%"
                      r="45"
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="10"
                      fill="transparent"
                    />
                    <motion.circle
                      cx="50%"
                      cy="50%"
                      r="45"
                      stroke="url(#grad)"
                      strokeWidth="10"
                      fill="transparent"
                      strokeDasharray="283"
                      strokeDashoffset={283 - (283 * securityScore) / 100}
                      initial={{ strokeDashoffset: 283 }}
                      animate={{
                        strokeDashoffset:
                          283 - (283 * securityScore) / 100,
                      }}
                      transition={{ duration: 1 }}
                    />
                    <defs>
                      <linearGradient id="grad">
                        <stop offset="0%" stopColor="#6366f1" />
                        <stop offset="100%" stopColor="#10b981" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center text-xl font-bold text-indigo-400">
                    {securityScore}%
                  </div>
                </div>

                <button
                  onClick={() => {
                    setResult(null);
                    setStep(1);
                    setSecurityScore(0);
                    setReasons([]);
                  }}
                  className="mt-8 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 transition"
                >
                  Verify Another Product
                </button>
              </motion.div>
            )}

            {/* FORM STEPS */}
            {!result && (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                {step === 1 && (
                  <>
                    <input
                      className={inputClass}
                      placeholder="Enter Secret Code"
                      onChange={(e) =>
                        setInput({ ...input, code: e.target.value })
                      }
                    />
                    <button
                      onClick={() => setStep(2)}
                      className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 font-semibold hover:scale-105 transition"
                    >
                      Continue →
                    </button>
                  </>
                )}

                {step === 2 && (
                  <>
                    <input
                      type="number"
                      className={inputClass}
                      placeholder="Enter Product Weight"
                      onChange={(e) =>
                        setInput({ ...input, weight: e.target.value })
                      }
                    />
                    <div className="flex gap-4">
                      <button
                        onClick={() => setStep(1)}
                        className="flex-1 py-4 rounded-xl border border-white/10"
                      >
                        Back
                      </button>
                      <button
                        onClick={() => setStep(3)}
                        className="flex-1 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600"
                      >
                        Continue →
                      </button>
                    </div>
                  </>
                )}

                {step === 3 && (
                  <>
                    <label className="flex flex-col items-center justify-center border-2 border-dashed border-white/20 rounded-2xl p-10 cursor-pointer hover:bg-white/5 transition">
                      <UploadCloud size={32} className="mb-3 text-indigo-400" />
                      Upload Product Image
                      <input
                        type="file"
                        className="hidden"
                        onChange={(e) =>
                          setInput({
                            ...input,
                            image: e.target.files[0],
                          })
                        }
                      />
                    </label>

                    <div className="flex gap-4">
                      <button
                        onClick={() => setStep(2)}
                        className="flex-1 py-4 rounded-xl border border-white/10"
                      >
                        Back
                      </button>
                      <button
                        onClick={verifyFinal}
                        className="flex-1 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 font-semibold shadow-xl hover:scale-105 transition"
                      >
                        Verify Authenticity
                      </button>
                    </div>
                  </>
                )}
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>

      <style jsx global>{`
        @keyframes gridMove {
          0% { background-position: 0 0; }
          100% { background-position: 60px 60px; }
        }
        .animate-gridMove {
          animation: gridMove 25s linear infinite;
        }
      `}</style>
    </div>
  );
}





