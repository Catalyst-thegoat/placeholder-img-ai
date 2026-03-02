"use client";

import { useState } from "react";

export default function Home() {
  const [width, setWidth] = useState(800);
  const [height, setHeight] = useState(600);
  const [bg, setBg] = useState("#3b82f6");
  const [text, setText] = useState("");
  const [textColor, setTextColor] = useState("#ffffff");

  const getUrl = () => `https://placehold.co/${width}x${bg.replace("#", "")}/${textColor.replace("#", "")}`;

  const copyUrl = (type: string) => {
    const url = type === "html" 
      ? `<img src="https://placehold.co/${width}x${bg.replace("#", "")}/${textColor.replace("#", "")}" alt="${text || "placeholder"}">`
      : `https://placehold.co/${width}x${bg.replace("#", "")}/${textColor.replace("#", "")}`;
    navigator.clipboard.writeText(url);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <header className="border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-xl">🖼️</div>
          <span className="text-xl font-bold">Placeholder.ai</span>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">Placeholder Images</h1>
          <p className="text-zinc-400 text-lg">Generate placeholder images for your designs</p>
        </div>

        <div className="grid grid-cols-4 gap-4 mb-8">
          <div>
            <label className="block text-sm text-zinc-400 mb-2">Width</label>
            <input type="number" value={width} onChange={(e) => setWidth(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800" />
          </div>
          <div>
            <label className="block text-sm text-zinc-400 mb-2">Height</label>
            <input type="number" value={height} onChange={(e) => setHeight(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800" />
          </div>
          <div>
            <label className="block text-sm text-zinc-400 mb-2">Background</label>
            <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="w-full h-12 rounded-xl cursor-pointer" />
          </div>
          <div>
            <label className="block text-sm text-zinc-400 mb-2">Text Color</label>
            <input type="color" value={textColor} onChange={(e) => setTextColor(e.target.value)} className="w-full h-12 rounded-xl cursor-pointer" />
          </div>
        </div>

        <div className="mb-8">
          <label className="block text-sm text-zinc-400 mb-2">Text (optional)</label>
          <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="e.g. 800x600" className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800" />
        </div>

        <div className="mb-8 rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800">
          <img src={getUrl()} alt="placeholder" className="w-full" style={{ aspectRatio: `${width}/${height}` }} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button onClick={() => copyUrl("url")} className="py-4 rounded-xl font-bold bg-zinc-800 hover:bg-zinc-700">
            Copy URL
          </button>
          <button onClick={() => copyUrl("html")} className="py-4 rounded-xl font-bold bg-gradient-to-r from-emerald-500 to-teal-600">
            Copy HTML
          </button>
        </div>
      </div>
    </div>
  );
}
