"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Navigation,
  CheckCircle2,
  Loader2,
  ArrowRight,
  Globe,
} from "lucide-react";

export default function LocationPage() {
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(
    null,
  );
  const [address, setAddress] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const getLocation = () => {
    setLoading(true);
    setStatus("idle");

    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setCoords({ lat: latitude, lng: longitude });

        try {
          const response = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`,
          );
          const data = await response.json();
          const neighborhood = data.locality || data.principalSubdivision;
          const city = data.city || "";
          const preciseLocation =
            neighborhood !== city
              ? `${neighborhood}, ${city}`
              : `${city}, ${data.principalSubdivision}`;

          setAddress(preciseLocation || "Unknown Location");
          setStatus("success");
        } catch (error) {
          console.error("Geocoding failed:", error);
          setAddress("Coordinates Acquired");
          setStatus("success");
        } finally {
          setLoading(false);
        }
      },
      (error) => {
        setStatus("error");
        setLoading(false);
        alert("Permission denied. We need your location to find nearby spots.");
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 },
    );
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-orange-500 selection:text-black">
      <div className="max-w-2xl mx-auto px-6 py-24 flex flex-col min-h-screen justify-center">
        <div className="flex gap-2 mb-8">
          <div className="h-1 w-12 bg-orange-500 shadow-[0_0_10px_#ff6600]"></div>
          <div className="h-1 w-12 bg-white/10"></div>
          <div className="h-1 w-12 bg-white/10"></div>
        </div>

        <header className="mb-12">
          <h1 className="text-5xl font-black italic uppercase tracking-tighter md:text-7xl text-orange-500 leading-none">
            Step 01: <br /> Locate.
          </h1>
          <p className="mt-6 text-neutral-400 font-medium text-lg max-w-md">
            Before we pivot, we need to know exactly where you're standing.
          </p>
        </header>

        <div className="relative group">
          <div className="absolute -inset-1 bg-orange-500/20 rounded-sm blur-xl opacity-50 group-hover:opacity-100 transition duration-1000"></div>
          <div className="relative p-8 border-2 border-orange-500 bg-black shadow-2xl">
            {!coords ? (
              <div className="text-center py-6">
                <div className="inline-flex p-4 rounded-full bg-orange-500/10 text-orange-500 mb-6 animate-pulse">
                  <Navigation size={40} />
                </div>
                <h2 className="text-2xl font-bold uppercase mb-4 tracking-tight">
                  Signal Required
                </h2>
                <button
                  onClick={getLocation}
                  disabled={loading}
                  className="w-full py-5 bg-orange-600 hover:bg-orange-500 text-black font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin" /> Triangulating...
                    </>
                  ) : (
                    "Consent to Location Sharing"
                  )}
                </button>
              </div>
            ) : (
              <div className="animate-in fade-in zoom-in-95 duration-500">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-green-500 text-black">
                    <CheckCircle2 size={32} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black uppercase italic tracking-tighter">
                      Location Locked
                    </h2>
                    <p className="text-green-500 text-xs font-bold uppercase tracking-widest">
                      Signal strength: High Precision
                    </p>
                  </div>
                </div>

                <div className="space-y-4 mb-10">
                  <div className="p-4 bg-neutral-900 border-l-4 border-orange-500">
                    <label className="text-[10px] font-black uppercase text-orange-500 tracking-[0.2em] block mb-1">
                      Detected Neighborhood
                    </label>
                    <div className="flex items-center gap-2">
                      <MapPin size={18} className="text-neutral-400" />
                      <span className="text-xl font-bold truncate">
                        {address || "Locating..."}
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-neutral-900/50 border border-white/5">
                      <label className="text-[10px] font-black uppercase text-neutral-500 tracking-[0.1em] block mb-1">
                        Latitude
                      </label>
                      <code className="text-orange-400 font-mono font-bold">
                        {coords.lat.toFixed(6)}
                      </code>
                    </div>
                    <div className="p-4 bg-neutral-900/50 border border-white/5">
                      <label className="text-[10px] font-black uppercase text-neutral-500 tracking-[0.1em] block mb-1">
                        Longitude
                      </label>
                      <code className="text-orange-400 font-mono font-bold">
                        {coords.lng.toFixed(6)}
                      </code>
                    </div>
                  </div>
                </div>

                <Link
                  href={`/details?lat=${coords.lat}&lng=${coords.lng}`}
                  className="w-full py-5 bg-white text-black font-black uppercase tracking-widest transition-all flex items-center justify-center gap-3 hover:bg-orange-500 shadow-[0_0_30px_rgba(255,255,255,0.1)] group"
                >
                  Proceed to Details
                  <ArrowRight
                    size={20}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Link>
              </div>
            )}
          </div>
        </div>
        <p className="mt-8 text-center text-[10px] uppercase tracking-[0.2em] text-neutral-600 font-bold">
          Encrypted Connection // GPS-Auth-01
        </p>
      </div>
    </div>
  );
}
