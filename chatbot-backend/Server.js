// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// ✅ Initialize OpenAI client
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  // organization: process.env.OPENAI_ORG_ID,   // uncomment if needed
  // project: process.env.OPENAI_PROJECT_ID,    // uncomment if needed
});

if (!process.env.OPENAI_API_KEY) {
  console.error("❌ Missing OPENAI_API_KEY in .env");
  process.exit(1);
} else {
  console.log("✅ API Key loaded, starts with:", process.env.OPENAI_API_KEY.slice(0, 7));
}

// 🟢 Chat route
app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini", // or gpt-4o, gpt-3.5-turbo
      messages: [{ role: "user", content: message }],
    });

    res.json({ reply: response.choices[0].message.content });
  } catch (err) {
    console.error("❌ API Error:", err.response?.status, err.response?.data || err.message);
    res
      .status(err.response?.status || 500)
      .json({ error: err.response?.data || "Something went wrong" });
  }
});

// 🟢 Start server
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
