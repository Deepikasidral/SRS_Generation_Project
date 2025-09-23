import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { generateSRS } from "../services/geminiService.ts";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.post("/api/generate-srs", async (req, res) => {
  try {
    const { projectDescription } = req.body;
    if (!projectDescription) {
      return res.status(400).json({ error: "projectDescription is required" });
    }
    const srs = await generateSRS(projectDescription);
    res.json(srs);
  } catch (error) {
    res.status(500).json({ error: "Failed to generate SRS" });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});