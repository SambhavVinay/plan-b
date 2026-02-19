"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, Users, Zap, UserPlus, Info } from "lucide-react";

function DetailsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [target, setTarget] = useState("");
  const [squadType, setSquadType] = useState("");
  const [crowdVibe, setCrowdVibe] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Get lat/lng from URL params passed from Step 1
    const lat = searchParams.get("lat");
    const lng = searchParams.get("lng");

    router.push(
      `/recommendations?target=${target}&vibe=${crowdVibe}&lat=${lat}&lng=${lng}`,
    );
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-orange-500 selection:text-black">
      <div className="max-w-2xl mx-auto px-6 py-20 flex flex-col min-h-screen">
        <div className="flex gap-2 mb-8">
          <div className="h-1 w-12 bg-orange-900"></div>
          <div className="h-1 w-12 bg-orange-500 shadow-[0_0_10px_#ff6600]"></div>
          <div className="h-1 w-12 bg-white/10"></div>
        </div>

        <header className="mb-12">
          <h1 className="text-5xl font-black italic uppercase tracking-tighter md:text-7xl text-orange-500 leading-none">
            Step 02: <br /> The Vibe.
          </h1>
          <p className="mt-6 text-neutral-400 font-medium text-lg">
            Tell us where you were headed and who you're with. We'll find the
            match.
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700"
        >
          <div className="group space-y-4">
            <label className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-orange-500">
              <Search size={14} /> 01. Original Destination
            </label>
            <div className="relative">
              <input
                type="text"
                required
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                placeholder="e.g. Truffles or Uncle Peter's"
                className="w-full bg-neutral-950 border-2 border-white/10 p-6 focus:border-orange-500 outline-none transition-all font-bold text-xl uppercase placeholder:text-neutral-800"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-700 group-focus-within:text-orange-500 transition-colors">
                <Info size={20} />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <label className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-orange-500">
              <UserPlus size={14} /> 02. Your Squad
            </label>
            <div className="grid grid-cols-2 gap-4">
              {["Solo/Date", "Friends Group"].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSquadType(type)}
                  className={`py-4 px-6 border-2 font-black uppercase text-sm italic transition-all ${
                    squadType === type
                      ? "border-orange-500 bg-orange-500 text-black shadow-[0_0_20px_rgba(255,102,0,0.4)]"
                      : "border-white/5 bg-neutral-900 text-neutral-500 hover:border-white/20"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <label className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-orange-500">
              <Users size={14} /> 03. Target Crowd
            </label>
            <div className="grid grid-cols-3 gap-3">
              {["Teens", "Early 20s", "20s-30s"].map((vibe) => (
                <button
                  key={vibe}
                  type="button"
                  onClick={() => setCrowdVibe(vibe)}
                  className={`py-5 border-2 font-black uppercase text-xs tracking-tighter transition-all ${
                    crowdVibe === vibe
                      ? "border-orange-500 bg-orange-500 text-black shadow-[0_0_20px_rgba(255,102,0,0.4)]"
                      : "border-white/5 bg-neutral-900 text-neutral-500 hover:border-white/20"
                  }`}
                >
                  {vibe}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-8">
            <button
              type="submit"
              disabled={!target || !squadType || !crowdVibe}
              className="group w-full py-6 bg-white text-black font-black uppercase italic text-2xl tracking-tighter transition-all hover:bg-orange-500 disabled:opacity-20 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
              Execute Plan-B{" "}
              <Zap
                size={24}
                className="fill-current group-hover:animate-bounce"
              />
            </button>
            <p className="mt-4 text-center text-[10px] uppercase tracking-[0.3em] text-neutral-700">
              Scanning for similar energy patterns...
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function DetailsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black" />}>
      <DetailsContent />
    </Suspense>
  );
}
