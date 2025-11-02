import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

// SambaNova API key (keep this secret!)
const API_KEY = "81d818a7-263b-44bb-93e2-d93d7bbb062c";

app.post("/api/chat", async (req, res) => {
  const { message } = req.body;

  try {
    const response = await fetch("https://api.sambanova.ai/v1/inference", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama-405b",
        input: message
      })
    });

    const data = await response.json();
    res.json({ reply: data.output || "No response from AI." });
  } catch (err) {
    console.error(err);
    res.json({ reply: "Error contacting AI." });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on port ${port}`));
