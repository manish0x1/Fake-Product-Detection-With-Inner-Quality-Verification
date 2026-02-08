"use client";
import {
  CheckCircle,
  XCircle,
  History,
  ShieldCheck,
} from "lucide-react";

export default function HistoryPage() {
  const history = [
    { id: "TS-001", status: "Genuine", date: "07 Feb 2025" },
    { id: "TS-002", status: "Fake", date: "07 Feb 2025" },
    { id: "TS-003", status: "Genuine", date: "07 Feb 2025" },
  ];

  return (
    <div className="relative bg-gradient-to-br from-indigo-100 via-white to-emerald-100 px-6 pt-32 pb-36 overflow-hidden">

      {/* ambient glow */}
      <div className="absolute -top-40 -left-40 w-[420px] h-[420px] bg-indigo-400/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -right-40 w-[420px] h-[420px] bg-emerald-400/20 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto">

        {/* ================= HEADER ================= */}
        <div className="text-center mb-24">
          <div className="mx-auto h-20 w-20 rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center shadow-2xl mb-8">
            <History className="text-white" size={36} />
          </div>

          <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight">
            Verification <span className="text-indigo-600">History</span>
          </h1>

          <p className="mt-6 text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
            A transparent, immutable log of all product verification attempts —
            designed for trust, traceability, and counterfeit detection.
          </p>
        </div>

        {/* ================= HISTORY CONTAINER ================= */}
        <div className="relative rounded-[2.5rem] bg-white/80 backdrop-blur-xl border border-gray-200 shadow-2xl overflow-hidden">

          {/* top accent */}
          <div className="h-1 w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-emerald-500" />

          <div className="divide-y divide-gray-100">

            {history.map((item, i) => (
              <div
                key={i}
                className="group flex flex-col md:flex-row md:items-center md:justify-between gap-6 px-10 py-8 hover:bg-indigo-50/50 transition"
              >
                {/* LEFT */}
                <div className="flex items-center gap-6">
                  <div className="h-12 w-12 rounded-2xl bg-indigo-50 flex items-center justify-center">
                    <ShieldCheck className="text-indigo-600" size={22} />
                  </div>

                  <div>
                    <p className="text-lg font-bold text-gray-900 tracking-tight">
                      {item.id}
                    </p>
                    <p className="text-sm text-gray-500">
                      {item.date}
                    </p>
                  </div>
                </div>

                {/* RIGHT */}
                <div className="flex items-center gap-3">
                  {item.status === "Genuine" ? (
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 border border-green-200 text-green-700 font-semibold text-sm">
                      <CheckCircle size={18} />
                      Genuine
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 border border-red-200 text-red-700 font-semibold text-sm">
                      <XCircle size={18} />
                      Fake
                    </span>
                  )}
                </div>
              </div>
            ))}

          </div>
        </div>

        {/* ================= FOOT NOTE ================= */}
        <div className="mt-24 text-center max-w-2xl mx-auto">
          <p className="text-sm text-gray-500 leading-relaxed">
            All verification records are permanently secured using
            <span className="font-semibold text-indigo-600">
              {" "}blockchain-backed immutability
            </span>,
            ensuring audit-grade transparency and trust.
          </p>
        </div>

      </div>
    </div>
  );
}  