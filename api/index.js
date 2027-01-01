// Vercel Serverless Function using Places API (New)
export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const API_KEY = process.env.GOOGLE_API_KEY;
  const PLACE_ID = "ChIJr-Xe6gXLWTkR_HMq1UxmLzE";

  if (!API_KEY) {
    return res.status(500).json({ error: "GOOGLE_API_KEY not set in Vercel" });
  }

  try {
    const response = await fetch(
      `https://places.googleapis.com/v1/places/${PLACE_ID}?languageCode=en`,
      {
        headers: {
          "X-Goog-Api-Key": API_KEY,
          "X-Goog-FieldMask": "rating,userRatingCount,reviews",
        },
      }
    );
    const data = await response.json();

    if (!response.ok) {
      // 500, not 502, so Cloudflare does not hide Google's message
      return res.status(500).json({
        error: "Google request failed",
        google_status: data.error?.status,
        message: data.error?.message,
      });
    }

    // Same format the React component already reads
    const reviews = (data.reviews || []).map((r) => ({
      author_name: r.authorAttribution?.displayName || "Google user",
      profile_photo_url: r.authorAttribution?.photoUri || "",
      author_url: r.authorAttribution?.uri || "",
      relative_time_description: r.relativePublishTimeDescription || "",
      rating: r.rating || 0,
      text: r.text?.text || "",
    }));

    res.setHeader("Cache-Control", "s-maxage=21600");
    return res.status(200).json({
      result: {
        reviews,
        rating: data.rating || 0,
        total: data.userRatingCount || 0,
      },
    });
  } catch (error) {
    return res.status(500).json({ error: "Server error", details: error.message });
  }
}
