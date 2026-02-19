import { NextResponse } from "next/server";

// 1. Improved Category Extraction - Strictly identifies the niche
async function getPlaceCategory(target: string) {
  try {
    const prompt = `The user is looking for competitors of "${target}". 
    Identify the general business category (e.g., "fast food restaurant", "specialty coffee", "pizza parlor").
    Return ONLY the category name. No extra text.`;

    const response = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      body: JSON.stringify({
        model: "llama3",
        prompt: prompt,
        stream: false,
      }),
    });

    const data = await response.json();
    return data.response.trim().replace(/[".]/g, "") || "restaurant";
  } catch (e) {
    return "fast food"; // Safe fallback for your specific use case
  }
}

async function getOllamaVibeMatch(reviews: string[], targetVibe: string) {
  try {
    if (reviews.length === 0) return 82;
    const prompt = `Reviews: ${reviews.join(" | ")}\nTarget Crowd: ${targetVibe}\nOn a scale of 0 to 100, how well do these reviews match this crowd vibe? Return ONLY the number.`;

    const response = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      body: JSON.stringify({
        model: "llama3",
        prompt: prompt,
        stream: false,
      }),
    });

    const data = await response.json();
    const score = parseInt(data.response.trim());
    return isNaN(score) ? 85 : score;
  } catch (e) {
    return 80;
  }
}

export async function POST(req: Request) {
  try {
    const { target, lat, lng, crowdVibe } = await req.json();

    if (!lat || !lng || lat === "null") {
      return NextResponse.json(
        { error: "Location signal missing" },
        { status: 400 },
      );
    }

    // A. Identify the category (e.g., "fast food restaurant")
    const category = await getPlaceCategory(target);

    // B. Get City context
    const geoRes = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=en`,
    );
    const geoData = await geoRes.json();
    const city = geoData.city || "Bengaluru";

    // C. NEW QUERY STRATEGY: Exclude the target name from the search query
    // Instead of "competitors of McDonald's", we search for "Top rated [category] in [city]"
    // This stops Google from just showing you McDonald's branches.
    const searchQuery = `best ${category} in ${city} for ${crowdVibe} crowd`;

    const response = await fetch("https://google.serper.dev/places", {
      method: "POST",
      headers: {
        "X-API-KEY": process.env.SERPER_API_KEY || "",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        q: searchQuery,
        location: `${lat}, ${lng}`,
        gl: "in",
        radius: 10000, // 10km focus
      }),
    });

    const data = await response.json();
    const rawPlaces = data.places || [];

    // D. Strict Filtering & Diversity Logic
    const uniqueBrands = new Set();
    const targetBrand = target.toLowerCase().trim();

    const filteredPlaces = rawPlaces.filter((place: any) => {
      const currentName = place.title.toLowerCase().trim();

      // 1. HARD BLOCK: Skip if the result is actually the target brand
      if (
        currentName.includes(targetBrand) ||
        targetBrand.includes(currentName)
      ) {
        return false;
      }

      // 2. DIVERSITY: Only allow one of each chain (e.g., one Taco Bell, not three)
      const brandIdentifier = currentName.split(" ")[0];
      if (uniqueBrands.has(brandIdentifier)) {
        return false;
      }

      uniqueBrands.add(brandIdentifier);
      return true;
    });

    // E. Map and Score
    const results = await Promise.all(
      filteredPlaces.slice(0, 8).map(async (place: any) => {
        const reviews = place.reviews?.map((r: any) => r.text) || [];
        const vibeScore = await getOllamaVibeMatch(reviews, crowdVibe);

        return {
          id: place.cid,
          name: place.title,
          address: place.address,
          image:
            place.thumbnailUrl ||
            "https://images.unsplash.com/photo-1517248135467-4c7ed9d42339",
          rating: place.rating || "New",
          confidence: vibeScore,
          // Fixed the URL syntax here
          mapLink: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.title)}&query_place_id=${place.cid}`,
          reviews: reviews.slice(0, 2),
          distance: place.address ? place.address.split(",")[0] : "Nearby",
        };
      }),
    );

    return NextResponse.json(results);
  } catch (error) {
    console.error("Critical API Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
