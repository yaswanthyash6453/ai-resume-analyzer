import { useState } from "react";
import { motion } from "framer-motion";

function App() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleFileChange = (e) => {
    const uploaded = e.target.files[0];
    setFile(uploaded);
    setResult(null);
  };

  const handleAnalyze = async () => {
    if (!file) return alert("Upload a resume first!");
    setLoading(true);

    const form = new FormData();
    form.append("file", file);

    try {
      const resp = await fetch("http://127.0.0.1:5000/analyze", {
        method: "POST",
        body: form,
      });

      const data = await resp.json();
      setResult(data);
    } catch (err) {
      alert("Backend Error!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-main-gradient flex items-center justify-center p-5">

      {/* MAIN CARD */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-3xl bg-slate-800/40 backdrop-blur-xl p-10 rounded-3xl shadow-2xl border border-cyan-500/20"
      >

        {/* TITLE */}
        <motion.h1
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-5xl font-bold text-center text-white floating"
        >
          🚀 AI Resume Analyzer
        </motion.h1>

        <p className="text-slate-300 text-center text-lg mt-3">
          Upload your resume and get instant AI insights.
        </p>

        {/* UPLOAD CARD */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-10 p-8 rounded-2xl bg-gradient-to-br from-slate-900/60 to-slate-800/40 border border-slate-700/30 shadow-xl"
        >

          {/* CUSTOM FILE INPUT */}
          <div className="custom-file text-center">

            {/* Beautiful Button */}
            <label
              htmlFor="file"
              className="cursor-pointer inline-block px-8 py-4 bg-gradient-to-r 
                         from-purple-600 via-pink-500 to-red-500 hover:scale-105 
                         transition-all duration-300 rounded-2xl text-white font-semibold 
                         shadow-lg shadow-pink-500/40"
            >
              📄 Choose Resume
            </label>

            <input
              id="file"
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
            />

            {/* File Name */}
            {file && (
              <p className="mt-4 text-cyan-300 text-lg font-medium">
                ✔ {file.name}
              </p>
            )}
          </div>

          {/* ANALYZE BUTTON */}
          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="mt-6 w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 
                       text-white text-xl font-semibold rounded-xl shadow-lg glow-btn
                       hover:scale-[1.03] hover:shadow-cyan-400/40 transition-all 
                       disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden"
          >
            <span className="absolute inset-0 bg-white opacity-[0.08] blur-2xl"></span>
            {loading ? "Analyzing..." : "Analyze Resume"}
          </button>
        </motion.div>

        {/* RESULTS */}
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-10 p-6 rounded-2xl bg-slate-800/40 border border-slate-700/40"
          >
            <h2 className="text-2xl text-white font-semibold">🔍 Results</h2>

            <div className="summary-box mt-4">
              <p><strong>Filename:</strong> {result.filename}</p>
              <p><strong>Score:</strong> {result.score} / 100</p>
            </div>

            <h3 className="text-cyan-300 font-semibold mt-4">Skills:</h3>
            <div className="flex gap-2 flex-wrap mt-2">
              {result.skills?.map((s, i) => (
                <span key={i} className="keyword-tag">{s}</span>
              ))}
            </div>

            <h3 className="text-yellow-300 font-semibold mt-4">Suggestions:</h3>
            {result.suggestions?.map((s, i) => (
              <p key={i} className="mt-2 text-slate-300">• {s}</p>
            ))}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

export default App;
