"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Star,
  ExternalLink,
  Zap,
  ArrowLeft,
  MessageSquareQuote,
  TrendingUp,
  MapPin,
  Loader2,
} from "lucide-react";

// Wrapper component to handle useSearchParams() which requires Suspense in Next.js
function RecommendationsContent() {
  const searchParams = useSearchParams();
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchPivots = async () => {
      setLoading(true);
      try {
        const response = await fetch("/api/recommend", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            target: searchParams.get("target"),
            crowdVibe: searchParams.get("vibe"),
            lat: searchParams.get("lat"),
            lng: searchParams.get("lng"),
          }),
        });

        if (!response.ok) throw new Error("Failed to fetch");

        const data = await response.json();
        setResults(data);
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    if (searchParams.get("target")) {
      fetchPivots();
    }
  }, [searchParams]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center text-orange-500 p-6 text-center">
        <div className="relative mb-8">
          <div className="absolute inset-0 rounded-full border-4 border-orange-500/20 animate-ping"></div>
          <Zap size={64} className="relative fill-current animate-pulse" />
        </div>
        <h2 className="text-3xl font-black uppercase italic tracking-tighter">
          Intercepting <br /> <span className="text-white">New Vibe...</span>
        </h2>
        <p className="text-neutral-600 text-xs mt-4 uppercase tracking-[0.4em] max-w-xs leading-loose">
          Scraping live maps for {searchParams.get("target")} alternatives in
          your radius.
        </p>
      </div>
    );
  }

  if (error || results.length === 0) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center text-center p-6">
        <h2 className="text-2xl font-black uppercase italic text-orange-500">
          Signal Lost
        </h2>
        <p className="text-neutral-400 mt-2">
          No nearby Plan-B spots found. Try a different vibe?
        </p>
        <Link
          href="/details"
          className="mt-8 px-8 py-4 bg-white text-black font-black uppercase tracking-tighter hover:bg-orange-500 transition-all"
        >
          Retry Search
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white selection:bg-orange-500 pb-20">
      <div className="max-w-2xl mx-auto px-6 pt-12">
        {/* Header Navigation */}
        <div className="flex items-center justify-between mb-10">
          <Link
            href="/details"
            className="p-2 border border-white/10 hover:border-orange-500 text-neutral-500 hover:text-orange-500 transition-all"
          >
            <ArrowLeft size={20} />
          </Link>
          <div className="text-right">
            <span className="text-[10px] font-black uppercase text-orange-500 tracking-widest block leading-none">
              Intelligence
            </span>
            <span className="text-sm font-bold uppercase italic tracking-tighter text-neutral-400">
              Pivots Found: {results.length}
            </span>
          </div>
        </div>

        <header className="mb-12">
          <h1 className="text-6xl font-black italic uppercase tracking-tighter text-white leading-[0.8]">
            Plan B <br />
            <span className="text-orange-500 stroke-text">Active.</span>
          </h1>
          <p className="mt-6 text-neutral-400 font-medium border-l-2 border-orange-500 pl-4">
            Displaying the best matches for a{" "}
            <span className="text-white">"{searchParams.get("vibe")}"</span>{" "}
            crowd.
          </p>
        </header>

        {/* Results List */}
        <div className="space-y-12">
          {results.map((place) => (
            <div
              key={place.id}
              className="group relative border-2 border-white/5 bg-neutral-950 overflow-hidden hover:border-orange-500/50 transition-all duration-500"
            >
              {/* Confidence Badge */}
              <div className="absolute top-0 right-0 z-20 bg-orange-600 text-black px-4 py-2 font-black italic text-sm flex items-center gap-1">
                <TrendingUp size={14} strokeWidth={3} />
                {place.confidence}% MATCH
              </div>

              {/* Image Section */}
              <div className="relative h-64 w-full overflow-hidden bg-neutral-900">
                <img
                  src={place.image}
                  alt={place.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  onError={(e) => {
                    // Fallback if the thumbnail fails to load
                    (e.target as HTMLImageElement).src =
                      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1000&auto=format&fit=crop";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-80"></div>

                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-4xl font-black uppercase italic tracking-tighter leading-none drop-shadow-xl text-white group-hover:text-orange-500 transition-colors">
                    {place.name}
                  </h3>
                  <div className="flex items-center gap-4 mt-3">
                    <span className="flex items-center gap-1 font-black text-xs bg-orange-600 text-black px-2 py-1">
                      <Star size={12} className="fill-current" /> {place.rating}
                    </span>
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400">
                      <MapPin size={10} className="inline mr-1" />{" "}
                      {place.distance}
                    </span>
                  </div>
                </div>
              </div>

              {/* Data/Reviews Section */}
              <div className="p-8 space-y-6">
                <div className="space-y-4">
                  <p className="text-[10px] font-black uppercase text-neutral-600 tracking-widest flex items-center gap-2">
                    <MessageSquareQuote size={14} className="text-orange-500" />{" "}
                    Vibe Check / Reviews
                  </p>
                  <div className="grid gap-3">
                    {place.reviews.map((review: string, i: number) => (
                      <div
                        key={i}
                        className="relative pl-6 py-2 border-l border-white/10 italic text-sm text-neutral-400 leading-relaxed bg-white/5"
                      >
                        <span className="absolute left-0 top-0 text-orange-500 font-black text-2xl opacity-20">
                          &ldquo;
                        </span>
                        {review}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Final Link */}
                <a
                  href={place.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full py-5 bg-white hover:bg-orange-500 text-black font-black uppercase italic tracking-tighter transition-all shadow-[0_10px_30px_rgba(255,255,255,0.05)]"
                >
                  Initiate Navigation <ExternalLink size={20} />
                </a>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-24 text-center text-[10px] uppercase tracking-[0.5em] text-neutral-800 font-black">
          Plan-B Protocol // End of List
        </p>
      </div>
    </div>
  );
}

// Final Export with Suspense for Next.js Client Side Navigation
export default function RecommendationsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black" />}>
      <RecommendationsContent />
    </Suspense>
  );
}
