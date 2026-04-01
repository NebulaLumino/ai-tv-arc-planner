"use client";

import { useState } from "react";
import FormFields from "./FormFields";

export default function Home() {
  const [output, setOutput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form.entries()));
    setIsLoading(true); setOutput(""); setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Generation failed");
      setOutput(json.result);
    } catch (err: any) { setError(err.message); }
    finally { setIsLoading(false); }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <header className="mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-lime-400 to-lime-600 bg-clip-text text-transparent mb-2">AI TV Arc Planner</h1>
        </header>
        <div className="grid md:grid-cols-2 gap-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <FormFields />
            <button type="submit" disabled={isLoading} className={"w-full bg-lime-600 hover:bg-lime-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition-colors"}>
              {isLoading ? "Generating..." : "Generate"}
            </button>
          </form>
          <div>
            {error && <div className="bg-red-900/30 border border-red-700 text-red-300 rounded-lg p-4 mb-4">{error}</div>}
            {isLoading && (
              <div className="bg-gray-800 rounded-xl p-8 text-center space-y-3">
                <div className="flex justify-center gap-2">
                  {[0,1,2].map(i => <span key={i} className={"w-3 h-3 text-lime-400 rounded-full animate-bounce"} style={{animationDelay: "${" + "i*0.1}s"}} />)}
                </div>
                <p className="text-gray-400 text-sm">Generating...</p>
              </div>
            )}
            {output && (
              <div className="bg-gray-800 rounded-xl p-6">
                <h3 className={"text-sm font-semibold mb-3 " + "text-lime-400"}>Result</h3>
                <pre className="text-gray-300 text-sm whitespace-pre-wrap leading-relaxed max-h-[600px] overflow-y-auto">{output}</pre>
              </div>
            )}
            {!output && !isLoading && (
              <div className="bg-gray-800/50 rounded-xl p-8 text-center text-gray-500 border-2 border-dashed border-gray-700">
                <p>Output will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
