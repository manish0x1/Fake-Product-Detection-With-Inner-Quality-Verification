"use client";
import { useState } from "react";
import {
  ShieldCheck,
  Lock,
  Scale,
  Camera,
  CheckCircle,
  XCircle,
} from "lucide-react";

export default function VerifyPage() {
  const product =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("product"))
      : null;

  const [step, setStep] = useState(1);
  const [result, setResult] = useState(null);
  const [reasons, setReasons] = useState([]);

  const [input, setInput] = useState({
    code: "",
    weight: "",
    image: null,
  });

  const verifyFinal = () => {
    const errors = [];

    if (!product) {
      errors.push("No product registered by manufacturer");
    } else {
      if (input.code !== product.secretCode)
        errors.push("Secret code mismatch");

      if (Math.abs(Number(input.weight) - Number(product.weight)) > 1)
        errors.push("Weight mismatch");

      if (!input.image)
        errors.push("Visual proof missing");
    }

    if (errors.length === 0) {
      setResult("authentic");
    } else {
      setResult("fake");
      setReasons(errors);
    }
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl bg-white text-gray-900 placeholder-gray-400 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500";

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-emerald-50 px-4 py-20">
      <div className="max-w-3xl mx-auto">

        {/* ================= HEADER ================= */}
        <div className="text-center mb-14">
          <div className="mx-auto h-20 w-20 rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center shadow-2xl mb-6">
            <ShieldCheck className="text-white" size={36} />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
            Product Verification
          </h1>
          <p className="mt-4 text-gray-600 max-w-xl mx-auto">
            A secure, multi-layer authentication process powered by
            <span className="font-semibold text-indigo-600"> TrueScan</span>
          </p>
        </div>

        {/* ================= CARD ================= */}
        <div className="bg-white rounded-[2.5rem] shadow-2xl p-10">

          {/* ================= PROGRESS ================= */}
          {!result && (
            <div className="flex justify-between mb-10 text-sm font-medium">
              {["Secret Code", "Weight", "Visual"].map((label, i) => (
                <span
                  key={i}
                  className={
                    step >= i + 1
                      ? "text-indigo-600"
                      : "text-gray-400"
                  }
                >
                  {label}
                </span>
              ))}
            </div>
          )}

          {/* ================= RESULT ================= */}
          {result && (
            <div className="text-center">
              {result === "authentic" ? (
                <>
                  <CheckCircle size={72} className="text-green-600 mx-auto mb-4" />
                  <h2 className="text-3xl font-bold text-green-700">
                    Product is Genuine
                  </h2>
                  <p className="text-green-600 mt-2">
                    All verification layers passed successfully.
                  </p>
                </>
              ) : (
                <>
                  <XCircle size={72} className="text-red-600 mx-auto mb-4" />
                  <h2 className="text-3xl font-bold text-red-700">
                    Counterfeit Detected
                  </h2>
                  <ul className="mt-6 text-left text-red-600 space-y-2">
                    {reasons.map((r, i) => (
                      <li key={i}>❌ {r}</li>
                    ))}
                  </ul>
                </>
              )}

              <button
                onClick={() => {
                  setResult(null);
                  setStep(1);
                  setReasons([]);
                }}
                className="mt-10 text-indigo-600 font-semibold underline"
              >
                Verify another product
              </button>
            </div>
          )}

          {/* ================= STEP 1 ================= */}
          {!result && step === 1 && (
            <div>
              <div className="flex items-center gap-3 mb-4 text-indigo-600">
                <Lock />
                <h3 className="font-semibold text-lg">
                  Layer 1 – Secret Code Verification
                </h3>
              </div>
              <input
                className={inputClass}
                placeholder="Enter secret code"
                value={input.code}
                onChange={(e) =>
                  setInput({ ...input, code: e.target.value })
                }
              />
              <button
                onClick={() => setStep(2)}
                className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold shadow-lg"
              >
                Continue
              </button>
            </div>
          )}

          {/* ================= STEP 2 ================= */}
          {!result && step === 2 && (
            <div>
              <div className="flex items-center gap-3 mb-4 text-indigo-600">
                <Scale />
                <h3 className="font-semibold text-lg">
                  Layer 2 – Weight Fingerprint Check
                </h3>
              </div>
              <input
                type="number"
                className={inputClass}
                placeholder="Enter product weight (grams)"
                value={input.weight}
                onChange={(e) =>
                  setInput({ ...input, weight: e.target.value })
                }
              />
              <button
                onClick={() => setStep(3)}
                className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold shadow-lg"
              >
                Continue
              </button>
            </div>
          )}

          {/* ================= STEP 3 ================= */}
          {!result && step === 3 && (
            <div>
              <div className="flex items-center gap-3 mb-4 text-indigo-600">
                <Camera />
                <h3 className="font-semibold text-lg">
                  Layer 3 – Visual Authentication
                </h3>
              </div>

              <label className="block border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center cursor-pointer hover:bg-gray-50 transition">
                <span className="text-gray-600">
                  Tap to upload product image / open camera
                </span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    setInput({ ...input, image: e.target.files[0] })
                  }
                />
              </label>

              <button
                onClick={verifyFinal}
                className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold shadow-lg"
              >
                Verify Authenticity
              </button>
            </div>
          )}
        </div>

        {/* ================= PREMIUM FRAMEWORK ================= */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <p className="text-xs uppercase tracking-widest text-gray-500">
              Triple-Trust Verification Framework
            </p>
            <h3 className="mt-2 text-lg font-semibold text-gray-800">
              How TrueScan Detects Counterfeits
            </h3>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: <Lock />,
                title: "Secure Packaging Check",
                desc: "Ensures the hidden manufacturer code has not been reused or tampered with.",
              },
              {
                icon: <Scale />,
                title: "Material Integrity Check",
                desc: "Detects material substitution by validating the product’s weight fingerprint.",
              },
              {
                icon: <Camera />,
                title: "Visual Authenticity Check",
                desc: "Confirms original appearance by analyzing visual proof from the product.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-2xl bg-white/80 backdrop-blur border border-gray-200 p-6 shadow-md hover:shadow-xl transition"
              >
                <div className="h-10 w-10 mb-4 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
                  {item.icon}
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  {item.title}
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}






