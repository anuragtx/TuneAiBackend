import axios from "axios";
import { getSpotifyToken } from "../config/spotify.js";

const moodMap = {
  happy: "happy upbeat",
  sad: "sad emotional",
  energetic: "energetic workout",
  relaxed: "chill calm",
  romantic: "love songs",
};

export const getSongsFromMood = async (mood) => {
  try {
    const token = await getSpotifyToken();
    const query = moodMap[mood.toLowerCase()] || "popular";

    const url = `https://api.spotify.com/v1/search?q=${encodeURIComponent(
      query
    )}&type=track&limit=30`;

    const response = await axios.get(url, {
      headers: { Authorization: `Bearer ${token}` },
    });

    // Map to simple array
    let songs = response.data.tracks.items.map((track) => ({
      title: track.name,
      artist: track.artists.map((a) => a.name).join(", "),
      url: track.external_urls.spotify,
      album: track.album.name,
      image: track.album.images[0]?.url,
    }));

    // Shuffle songs for randomness
    songs = songs.sort(() => Math.random() - 0.5);
    // Return a random batch (e.g., 10 songs)
    return songs.slice(0, 10);
  } catch (error) {
    console.error("Spotify search error:", error.response?.data || error.message);
    throw new Error("Failed to fetch songs from Spotify");
  }
};
