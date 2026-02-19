import Link from "next/link";
import { MapPin, Users, Zap, Search, ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-orange-500 selection:text-black">
      {/* Hero Section */}
      <main className="relative flex flex-col items-center justify-center px-6 pt-32 pb-40 text-center overflow-hidden">
        {/* Neon Glow Effects */}
        <div className="absolute top-0 -z-10 h-full w-full">
          <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 h-[600px] w-[600px] rounded-full bg-orange-600/20 blur-[120px]"></div>
          <div className="absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-orange-500/10 blur-[100px]"></div>
        </div>

        <div className="relative z-10 animate-in fade-in slide-in-from-bottom-10 duration-1000">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 text-xs font-bold tracking-widest uppercase border-2 border-orange-500 bg-orange-500/10 text-orange-500 rounded-sm shadow-[0_0_15px_rgba(249,115,22,0.3)]">
            <Zap size={14} className="fill-current" />
            Plan-B Activated
          </div>

          <h1 className="max-w-5xl text-6xl font-black tracking-tighter md:text-8xl lg:text-9xl uppercase italic">
            Don't Wait. <br />
            <span className="text-transparent stroke-orange-500 [text-shadow:_0_0_30px_rgb(255_102_0_/_40%)] [-webkit-text-stroke:2px_#ff6600]">
              Just Pivot.
            </span>
          </h1>

          <p className="max-w-xl mx-auto mt-10 text-lg font-medium text-neutral-400 md:text-xl leading-relaxed">
            Stuck in the Truffles queue? Skip the 60-minute wait. Find the same
            vibe, the same crowd, and a better table—seconds away.
          </p>

          <div className="flex flex-col items-center justify-center gap-6 mt-16 sm:flex-row">
            <Link
              href="/location"
              className="group relative px-10 py-5 bg-orange-600 hover:bg-orange-500 text-black font-black uppercase tracking-tighter transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(234,88,12,0.4)]"
            >
              <span className="flex items-center gap-2 text-xl">
                Get Started <ArrowRight size={24} strokeWidth={3} />
              </span>
            </Link>

            <button className="px-10 py-5 font-bold uppercase tracking-tighter border-2 border-white hover:bg-white hover:text-black transition-all">
              See the map
            </button>
          </div>
        </div>
      </main>

      {/* Feature Grid with Neon Borders */}
      <section className="px-6 py-24 border-t border-orange-500/20 bg-neutral-950">
        <div className="grid max-w-6xl gap-8 mx-auto md:grid-cols-3">
          {[
            {
              icon: <MapPin size={32} />,
              title: "Nearby Spots",
              desc: "Walking distance alternatives so you don't even need an Uber.",
            },
            {
              icon: <Users size={32} />,
              title: "The Right Crowd",
              desc: "Filters for early 20s, teens, or the chill 30s crowd instantly.",
            },
            {
              icon: <Search size={32} />,
              title: "Vibe Match",
              desc: "Menu, music, and lighting—replicated in your Plan B.",
            },
          ].map((feature, i) => (
            <div
              key={i}
              className="group p-8 border border-white/5 bg-black hover:border-orange-500/50 transition-all duration-500"
            >
              <div className="mb-6 text-orange-500 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-black uppercase mb-3 italic tracking-tight">
                {feature.title}
              </h3>
              <p className="text-neutral-500 group-hover:text-neutral-300 transition-colors">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 text-center border-t border-white/5 bg-black">
        <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-neutral-700">
          Plan-B // Designed for the{" "}
          <span className="text-orange-900">Bangalore</span> Social Scene
        </p>
      </footer>
    </div>
  );
}
