import { getSongsFromMood } from "../services/spotifyServices.js";
import { recognizeAudio, recognizeHumming  } from "../services/acrService.js";
import { getSpotifyToken } from "../config/spotify.js";
import axios from "axios";

export const recommendSongs = async (req, res) => {
  try {
    const { mood } = req.body;

    if (!mood) {
      return res.status(400).json({ success: false, message: "Mood is required" });
    }

    // Call Spotify service to fetch songs
    const songs = await getSongsFromMood(mood);

    res.json({
      success: true,
      mood: mood,
      songs,
    });
  } catch (error) {
    console.error("Error in recommendSongs:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to fetch songs",
    });
  }
};



// Detect playback audio
export const detectAudioSong = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: "Audio file is required" });

    const acrResult = await recognizeAudio(req.file.path);

    if (!acrResult.metadata?.music?.length) {
      return res.json({ success: false, message: "Song not recognized" });
    }

    const song = acrResult.metadata.music[0];
    const title = song.title;
    const artist = song.artists.map(a => a.name).join(", ");

    // Get Spotify metadata
    const token = await getSpotifyToken();
    const spotifyRes = await axios.get(
      `https://api.spotify.com/v1/search?q=${encodeURIComponent(title + " " + artist)}&type=track&limit=1`,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    const track = spotifyRes.data.tracks.items[0];

    res.json({
      success: true,
      source: "audio",
      title,
      artist,
      album: track?.album.name,
      spotify_url: track?.external_urls.spotify,
      preview_url: track?.preview_url,
      image: track?.album.images[0]?.url,
    });
  } catch (error) {
    console.error("detectAudioSong error:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

//  Detect humming audio
export const detectHummingSong = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: "Humming file is required" });

    const acrResult = await recognizeHumming(req.file.path);

    if (!acrResult.metadata?.humming?.length) {
      return res.json({ success: false, message: "Song not recognized" });
    }

    const song = acrResult.metadata.humming[0];
    const title = song.title;
    const artist = song.artists.map(a => a.name).join(", ");

    // Get Spotify metadata
    const token = await getSpotifyToken();
    const spotifyRes = await axios.get(
      `https://api.spotify.com/v1/search?q=${encodeURIComponent(title + " " + artist)}&type=track&limit=1`,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    const track = spotifyRes.data.tracks.items[0];

    res.json({
      success: true,
      source: "humming",
      title,
      artist,
      album: track?.album.name,
      spotify_url: track?.external_urls.spotify,
      preview_url: track?.preview_url,
      image: track?.album.images[0]?.url,
    });
  } catch (error) {
    console.error("detectHummingSong error:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};