import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const deepseekApiKey = process.env.DEEPSEEK_API_KEY;
const deepseekBaseUrl = process.env.DEEPSEEK_BASE_URL || "https://api.deepseek.com";
const deepseekModel = process.env.DEEPSEEK_MODEL || "deepseek-chat";

app.get("/", (req, res) => {
  res.json({
    status: "OK",
    message: "Jasa Raharja AI Backend is running",
  });
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (!message) {
      return res.status(400).json({
        error: "Message is required",
      });
    }

    if (!deepseekApiKey) {
      return res.status(500).json({
        error: "DEEPSEEK_API_KEY belum diset di environment (.env)",
      });
    }

    const systemPrompt = `Anda adalah JR Sentinel AI, asisten analitik untuk Jasa Raharja.
Fokus Anda adalah membantu analisis risiko kecelakaan, hotspot jalan, golden hour, klaim, dan rekomendasi intervensi keselamatan.`;

    const messages = [
      { role: "system", content: systemPrompt },
      ...history.map((item) => ({
        role: item.role === "user" ? "user" : "assistant",
        content: item.text,
      })),
      { role: "user", content: message },
    ];

    const response = await fetch(`${deepseekBaseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${deepseekApiKey}`,
      },
      body: JSON.stringify({
        model: deepseekModel,
        messages,
        stream: false,
        temperature: 0.7,
        max_tokens: 1024,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      return res.status(502).json({
        error: `DeepSeek API error (${response.status} ${response.statusText})`,
        details: errorText,
      });
    }

    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content;
    if (!reply) {
      return res.status(502).json({
        error: "DeepSeek API returned empty response",
        details: data,
      });
    }

    res.json({
      reply,
    });
  } catch (error) {
    console.error("DeepSeek Error:", {
      message: error?.message,
    });

    res.status(500).json({
      error: "Terjadi kesalahan pada AI server",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Jasa Raharja AI Backend running on port ${PORT}`);
});
