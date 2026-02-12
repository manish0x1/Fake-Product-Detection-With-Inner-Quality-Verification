"use client";

import "./globals.css";
import Link from "next/link";
import { ShieldCheck, Menu, X, Wallet } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function RootLayout({ children }) {
  const [open, setOpen] = useState(false);
  const [account, setAccount] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const connectWallet = async () => {
    if (window.ethereum) {
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });
      setAccount(accounts[0]);
    } else {
      alert("Install MetaMask");
    }
  };

  return (
    <html lang="en">
      <body className="min-h-screen bg-[#050816] text-white overflow-x-hidden">

        {/* ===== AURORA BACKGROUND ===== */}
        <div className="fixed inset-0 -z-10 overflow-hidden">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
            className="absolute -top-[500px] -left-[500px] w-[1000px] h-[1000px] bg-indigo-600/30 rounded-full blur-[200px]"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-[500px] -right-[500px] w-[1000px] h-[1000px] bg-emerald-500/30 rounded-full blur-[200px]"
          />
        </div>

        {/* ================= NAVBAR ================= */}
        <motion.header
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-7xl transition-all duration-500 ${
            scrolled
              ? "bg-white/10 backdrop-blur-3xl border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
              : "bg-white/5 backdrop-blur-xl border border-white/10"
          } rounded-2xl`}
        >

          {/* Animated Gradient Border */}
          <div className="absolute inset-0 rounded-2xl p-[1px] bg-gradient-to-r from-indigo-500 via-violet-500 to-emerald-400 animate-gradientMove">
            <div className="h-full w-full rounded-2xl bg-[#0a0f1f]/80 backdrop-blur-3xl" />
          </div>

          <div className="relative px-8 py-4 flex justify-between items-center">

            {/* ===== LOGO ===== */}
            <Link href="/" className="flex items-center gap-3 font-semibold text-lg">
              <motion.div
                animate={{
                  boxShadow: [
                    "0 0 0px #6366f1",
                    "0 0 40px #6366f1",
                    "0 0 0px #6366f1",
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center"
              >
                <ShieldCheck size={18} />
              </motion.div>
              <span>
                True<span className="text-indigo-400">Scan</span>
              </span>
            </Link>

            {/* ===== DESKTOP NAV ===== */}
            <nav className="hidden md:flex items-center gap-10 text-sm font-medium">

              {["How it Works", "History"].map((item, i) => (
                <Link
                  key={i}
                  href={`/${item.toLowerCase().replace(/ /g, "-")}`}
                  className="relative text-gray-300 hover:text-white transition group"
                >
                  {item}
                  <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-gradient-to-r from-indigo-400 to-emerald-400 transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}

              {/* Verify Button */}
              <motion.div whileHover={{ scale: 1.08 }}>
                <Link
                  href="/verify"
                  className="px-6 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 font-semibold shadow-xl"
                >
                  Verify
                </Link>
              </motion.div>

              {/* Wallet Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={connectWallet}
                className="relative px-6 py-2 rounded-xl bg-white/10 border border-white/20 font-semibold flex items-center gap-2 overflow-hidden"
              >
                <Wallet size={16} />
                {account
                  ? `${account.slice(0, 6)}...${account.slice(-4)}`
                  : "Connect Wallet"}

                <motion.span
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ repeat: Infinity, duration: 4 }}
                  className="absolute top-0 left-0 w-1/3 h-full bg-white/20 skew-x-12"
                />
              </motion.button>

            </nav>

            {/* ===== MOBILE MENU ICON ===== */}
            <button onClick={() => setOpen(!open)} className="md:hidden">
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* ===== MOBILE MENU ===== */}
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="md:hidden px-8 pb-6 space-y-4 text-sm"
              >
                <Link href="/how-it-works">How it Works</Link>
                <Link href="/history">History</Link>
                <Link
                  href="/verify"
                  className="block px-4 py-2 rounded-lg bg-indigo-600 text-center"
                >
                  Verify
                </Link>
                <button
                  onClick={connectWallet}
                  className="w-full px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600"
                >
                  {account
                    ? `${account.slice(0, 6)}...${account.slice(-4)}`
                    : "Connect Wallet"}
                </button>
              </motion.div>
            )}
          </AnimatePresence>

        </motion.header>

        <main className="pt-40">{children}</main>

        <footer className="text-center py-10 text-gray-500 text-sm mt-20">
          © {new Date().getFullYear()} TrueScan · Enterprise Blockchain Secured
        </footer>

        {/* ===== GRADIENT BORDER ANIMATION ===== */}
        <style jsx global>{`
          @keyframes gradientMove {
            0% { background-position: 0% 50%; }
            100% { background-position: 200% 50%; }
          }
          .animate-gradientMove {
            background-size: 200% 200%;
            animation: gradientMove 8s linear infinite;
          }
        `}</style>

      </body>
    </html>
  );
}
