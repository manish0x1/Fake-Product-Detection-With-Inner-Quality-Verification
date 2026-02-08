"use client";
import { useState } from "react";
import {
  ShieldCheck,
  Save,
  Loader2,
  Package,
  Hash,
  Scale,
  Palette,
} from "lucide-react";

export default function AdminPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [data, setData] = useState({
    name: "",
    secretCode: "",
    weight: "",
    color: "#4f46e5",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      localStorage.setItem("product", JSON.stringify(data));
      setLoading(false);
      setSuccess(true);
    }, 2000);
  };

  const inputClass =
    "w-full pl-10 pr-4 py-3.5 rounded-xl border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition";

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-indigo-100 px-4 py-14">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14">

        {/* INFO */}
        <div className="hidden lg:block">
          <div className="sticky top-14 rounded-3xl bg-gradient-to-br from-indigo-600 to-indigo-500 text-white p-10 shadow-2xl">
            <ShieldCheck size={48} className="mb-6" />
            <h2 className="text-4xl font-bold mb-4">
              TrueScan Manufacturer
            </h2>
            <p className="text-indigo-100 leading-relaxed">
              Securely register genuine products using multi-layer physical
              verification to prevent counterfeiting.
            </p>

            <ul className="mt-8 space-y-3 text-sm">
              <li>✔ Secret Internal Code</li>
              <li>✔ Weight Fingerprint</li>
              <li>✔ Color Signature</li>
            </ul>
          </div>
        </div>

        {/* FORM */}
        <div className="bg-white/90 backdrop-blur-xl border border-gray-200 rounded-3xl shadow-2xl p-10">

          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
            Register New Product
          </h1>
          <p className="text-gray-500 mb-10">
            Create a secure blockchain-backed product identity
          </p>

          {success && (
            <div className="bg-green-100 border border-green-200 p-4 rounded-xl mb-8 text-green-800">
              ✅ Product registered successfully  
              <br />
              Product ID: <b>TS-001</b>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">

            {/* Product Name */}
            <div>
              <label className="text-sm font-medium text-gray-700">
                Product Name
              </label>
              <div className="relative mt-2">
                <Package size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  className={inputClass}
                  placeholder="Luxury Watch Model X"
                  onChange={(e) =>
                    setData({ ...data, name: e.target.value })
                  }
                />
              </div>
            </div>

            {/* Secret Code */}
            <div>
              <label className="text-sm font-medium text-gray-700">
                Secret Code
              </label>
              <div className="relative mt-2">
                <Hash size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  className={inputClass}
                  placeholder="Unique internal code"
                  onChange={(e) =>
                    setData({ ...data, secretCode: e.target.value })
                  }
                />
              </div>
            </div>

            {/* Weight */}
            <div>
              <label className="text-sm font-medium text-gray-700">
                Exact Weight (grams)
              </label>
              <div className="relative mt-2">
                <Scale size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="number"
                  step="0.01"
                  className={inputClass}
                  placeholder="100.50"
                  onChange={(e) =>
                    setData({ ...data, weight: e.target.value })
                  }
                />
              </div>
            </div>

            {/* Color */}
            <div>
              <label className="text-sm font-medium text-gray-700">
                Color Signature
              </label>
              <div className="flex items-center gap-5 mt-3">
                <Palette className="text-gray-500" />
                <input
                  type="color"
                  value={data.color}
                  className="h-14 w-14 rounded-xl border border-gray-300 cursor-pointer"
                  onChange={(e) =>
                    setData({ ...data, color: e.target.value })
                  }
                />
                <span className="font-mono text-gray-800">
                  {data.color}
                </span>
              </div>
            </div>

            {/* Submit */}
            <button
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg transition"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Registering…
                </>
              ) : (
                <>
                  <Save size={20} />
                  Register Product
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}











