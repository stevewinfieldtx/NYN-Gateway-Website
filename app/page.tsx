"use client";
import { useState } from 'react';

export default function NYNGateway() {
  const [prompt, setPrompt] = useState("");
  const [category, setCategory] = useState("fast");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAudit = async () => {
    setLoading(true);
    try {
      const res = await fetch(process.env.NEXT_PUBLIC_RAILWAY_URL + "/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category: category,
          messages: [{ role: "user", content: prompt }]
        }),
      });
      const data = await res.json();
      setResponse(data.choices[0].message.content);
    } catch (error) {
      setResponse("Error: Ensure your Railway service is live and URL is set.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-8 font-sans">
      <div className="max-w-3xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl font-bold text-blue-400 mb-2">NYN Impact Gateway</h1>
          <p className="text-slate-400 text-lg">The "Expert Map" for AI Optimization.</p>
        </header>

        <div className="bg-slate-800 rounded-xl p-6 shadow-2xl border border-slate-700">
          <label className="block text-sm font-semibold mb-2 text-slate-300">Select Advice Category</label>
          <select 
            value={category} 
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-slate-700 border border-slate-600 rounded-lg p-3 mb-6 focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="fast">Fast & Efficient (B2B/General)</option>
            <option value="logic">Deep Logic & Reasoning (Strategy)</option>
            <option value="creative">Unfiltered Creative (Roleplay/Copy)</option>
          </select>

          <label className="block text-sm font-semibold mb-2 text-slate-300">Input Prompt</label>
          <textarea 
            className="w-full bg-slate-700 border border-slate-600 rounded-lg p-4 h-40 mb-6 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="What should we build today, Steven?"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />

          <button 
            onClick={handleAudit}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-500 transition-colors py-4 rounded-lg font-bold text-lg disabled:opacity-50"
          >
            {loading ? "Routing to Expert..." : "Execute via NYN Gateway"}
          </button>
        </div>

        {response && (
          <div className="mt-12 bg-slate-800 rounded-xl p-8 border border-blue-500/30 shadow-inner">
            <h2 className="text-blue-400 font-bold mb-4">NYN Expert Response:</h2>
            <div className="prose prose-invert max-w-none whitespace-pre-wrap text-slate-200">
              {response}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}