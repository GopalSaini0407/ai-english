import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

const app = express();
app.use(cors());
app.use(bodyParser.json());

// POST endpoint: /correct
app.post("/correct", async (req, res) => {
  const { text } = req.body;

  try {
    // Node 18+ builtin fetch use
    const response = await fetch(
      `https://api.languagetool.org/v2/check`,
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          text: text,
          language: "en-US",
        }),
      }
    );

    const data = await response.json();

    // Simple correction logic
    let corrected = text;
    if (data.matches.length > 0) {
      data.matches.forEach((m) => {
        if (m.replacements && m.replacements.length > 0) {
          corrected = corrected.replace(
            corrected.substring(m.offset, m.offset + m.length),
            m.replacements[0].value
          );
        }
      });
    }

    res.json({ corrected });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
});

// Start server
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));