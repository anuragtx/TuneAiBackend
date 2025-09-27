// src/routes/songRoutes.js
import express from "express";
import { recommendSongs } from "../controllers/songController.js";
import authUser from "../middleware/authUser.js"; // optional if you want auth
import multer from "multer";
import { detectAudioSong, detectHummingSong } from "../controllers/songController.js";

const upload = multer({ dest: "uploads/" });
const songRouter = express.Router();

// Protected route (requires login)
songRouter.post("/mood", authUser, recommendSongs);
songRouter.post("/detect-audio", upload.single("audio"), detectAudioSong);
songRouter.post("/detect-humming", upload.single("humming"), detectHummingSong);

// If you want it public (no login required), use:
// songRouter.post("/mood", recommendSongs);

export default songRouter;
