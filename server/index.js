import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import aiRouter from "./routes/ai.js";
import scoreRouter from "./routes/score.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/ai", aiRouter);
app.use("/api/score", scoreRouter);

const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`Server running on port ${port} 🚀`);
});