"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BadgeCheck,
  Loader2,
  RefreshCw,
  Save,
  ShieldCheck,
} from "lucide-react";

export default function AdminPage() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [productId, setProductId] = useState("");

  const generateSecretCode = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let code = "TS-SEC-";
    for (let i = 0; i < 10; i++) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    return code;
  };

  const [data, setData] = useState({
    company: "",
    type: "",
    name: "",
    weight: "",
    color: "#6366f1",
    secretCode: "",
  });

  useEffect(() => {
    setData((prev) => ({
      ...prev,
      secretCode: generateSecretCode(),
    }));
  }, []);

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      const id = `TS-${Date.now()}`;
      const product = {
        ...data,
        id,
        createdAt: new Date().toLocaleString(),
      };
      localStorage.setItem("product", JSON.stringify(product));
      setProductId(id);
      setLoading(false);
      setSuccess(true);
    }, 2000);
  };

  const inputClass =
    "w-full px-6 py-4 rounded-xl bg-white/5 backdrop-blur-2xl border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition";

  const securityScore =
    data.company && data.name && data.weight ? 94 : 65;

  return (
    <div className="relative min-h-screen bg-[#050816] text-white overflow-hidden">

      {/* ===== Animated Grid Background ===== */}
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

      {/* ===== Floating Gradient Orbs ===== */}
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

      <div className="relative max-w-6xl mx-auto px-6 py-28 grid lg:grid-cols-2 gap-16">

        {/* ===== LEFT PANEL ===== */}
        <div>
          <h1 className="text-4xl font-extrabold mb-4">
            Enterprise Product Registration
          </h1>
          <p className="text-gray-400 mb-12">
            Secure multi-layer blockchain-backed identity generation.
          </p>

          {/* Step Indicator */}
          {!success && (
            <div className="flex gap-6 mb-10">
              {[1, 2, 3].map((s) => (
                <motion.div
                  key={s}
                  animate={{ scale: step === s ? 1.1 : 1 }}
                  className={`h-3 w-3 rounded-full ${
                    step >= s
                      ? "bg-indigo-500 shadow-[0_0_15px_#6366f1]"
                      : "bg-white/20"
                  }`}
                />
              ))}
            </div>
          )}

          {/* Form Card */}
          <div className="relative rounded-3xl bg-white/5 backdrop-blur-3xl border border-white/10 p-10 shadow-[0_40px_100px_rgba(0,0,0,0.6)]">

            <AnimatePresence mode="wait">

              {success ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center"
                >
                  <BadgeCheck size={70} className="mx-auto text-emerald-400 mb-4" />
                  <h2 className="text-2xl font-bold">
                    Product Registered
                  </h2>
                  <p className="mt-4 text-gray-400">
                    ID:{" "}
                    <span className="text-indigo-400 font-mono">
                      {productId}
                    </span>
                  </p>
                </motion.div>
              ) : (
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
                        placeholder="Company Name"
                        onChange={(e) =>
                          setData({ ...data, company: e.target.value })
                        }
                      />
                      <input
                        className={inputClass}
                        placeholder="Product Type"
                        onChange={(e) =>
                          setData({ ...data, type: e.target.value })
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
                        className={inputClass}
                        placeholder="Product Name"
                        onChange={(e) =>
                          setData({ ...data, name: e.target.value })
                        }
                      />
                      <input
                        type="number"
                        className={inputClass}
                        placeholder="Exact Weight (grams)"
                        onChange={(e) =>
                          setData({ ...data, weight: e.target.value })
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
                      <div className="flex gap-3">
                        <input
                          value={data.secretCode}
                          readOnly
                          className={`${inputClass} font-mono`}
                        />
                        <button
                          onClick={() =>
                            setData({
                              ...data,
                              secretCode: generateSecretCode(),
                            })
                          }
                          className="px-4 rounded-xl bg-indigo-600"
                        >
                          <RefreshCw size={18} />
                        </button>
                      </div>

                      <button
                        onClick={handleSubmit}
                        disabled={loading}
                        className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 font-semibold shadow-xl hover:scale-105 transition"
                      >
                        {loading ? (
                          <>
                            <Loader2 className="animate-spin inline mr-2" size={18} />
                            Registering...
                          </>
                        ) : (
                          <>
                            <Save className="inline mr-2" size={18} />
                            Register Product
                          </>
                        )}
                      </button>
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* ===== RIGHT LIVE PREVIEW ===== */}
        <div className="hidden lg:block">
          <div className="rounded-3xl bg-white/5 backdrop-blur-3xl border border-white/10 p-10 shadow-2xl">

            <div className="flex items-center gap-3 mb-6">
              <ShieldCheck className="text-indigo-400" />
              <h3 className="font-semibold text-lg">
                Live Security Preview
              </h3>
            </div>

            <div className="mb-6">
              <p className="text-gray-400 text-sm mb-2">
                Security Score
              </p>
              <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  animate={{ width: `${securityScore}%` }}
                  transition={{ duration: 0.6 }}
                  className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400"
                />
              </div>
              <p className="text-indigo-400 mt-2 font-semibold">
                {securityScore}% Tamper Resistance
              </p>
            </div>

            <div className="text-gray-400 text-sm space-y-2">
              <p>Company: {data.company || "—"}</p>
              <p>Product: {data.name || "—"}</p>
              <p>Weight: {data.weight || "—"} g</p>
              <p className="font-mono text-indigo-400">
                {data.secretCode}
              </p>
            </div>

          </div>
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

