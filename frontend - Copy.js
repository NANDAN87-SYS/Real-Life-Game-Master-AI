// controllers/gameController.js

const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

exports.playTurn = async (req, res) => {
  const { character, scenario, action } = req.body;

  const prompt = `
You are a Real-Life Game Master.

Character:
${JSON.stringify(character)}

Current Scenario:
${scenario}

Player Action:
${action}

Respond with:
1. Narrative
2. Consequences
3. Updated Stats
4. New Choices
`;

  const response = await client.chat.completions.create({
    model: "gpt-4.1",
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
  });

  res.json({
    result: response.choices[0].message.content,
  });
};