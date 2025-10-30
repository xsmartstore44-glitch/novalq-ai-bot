import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import fetch from "node-fetch";

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public")); // public folder serve करेगा

const OPENAI_API_KEY = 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
const PORT = process.env.PORT || 5000;

app.post("/chat", async (req, res) => {
  const userMessage = req.body.message;

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: userMessage }],
      }),
    });

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || "NovaIQ को जवाब नहीं मिला।";

    res.json({ reply });
  } catch (error) {
    res.status(500).json({ reply: "OpenAI API से कनेक्ट करने में दिक्कत आई।" });
  }
});

app.listen(PORT, () =>
  console.log(`✅ NovaIQ server running on http://localhost:${PORT}`)
);
