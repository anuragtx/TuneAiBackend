import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './config/mongoDb.js';
import userRouter from './routes/userRoutes.js';
import songRouter from "./routes/songRoutes.js";

const app = express();
const port = process.env.PORT || 4000;
connectDB();
//middleware
app.use(cors());
app.use(express.json());

//api endpoints

app.use("/api/user", userRouter);
app.use("/api/songs", songRouter);
app.get('/', (req, res) => {
  res.send('Welcome to the backend server!');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
