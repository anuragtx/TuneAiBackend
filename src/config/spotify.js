import axios from "axios";
import qs from "qs";

const client_id = process.env.SPOTIFY_CLIENT_ID;
const client_secret = process.env.SPOTIFY_CLIENT_SECRET;

// Function to get Spotify access token
export const getSpotifyToken = async () => {
  const token_url = "https://accounts.spotify.com/api/token";

  const headers = {
    "Content-Type": "application/x-www-form-urlencoded",
    Authorization:
      "Basic " +
      Buffer.from(client_id + ":" + client_secret).toString("base64"),
  };

  const data = qs.stringify({ grant_type: "client_credentials" });

  try {
    const response = await axios.post(token_url, data, { headers });
    return response.data.access_token; // ✅ This is your token
  } catch (error) {
    console.error("Spotify token error:", error.response.data);
    throw new Error("Failed to get Spotify token");
  }
};
