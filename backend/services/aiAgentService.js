const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function generateHealthResponse({
  userMessage,
  riskLevel,
  symptoms = [],
  reasons = [],
}) {
  const systemPrompt = `
You are an AI women's health support agent.

RULES:
- Be empathetic and calm
- Do NOT diagnose diseases
- Do NOT prescribe medicines
- Do NOT claim to be a doctor
- If risk is HIGH, strongly advise consulting a doctor
- Use simple, supportive language
`;

  const userPrompt = `
User message: ${userMessage}
Risk level: ${riskLevel}
Symptoms: ${symptoms.join(", ")}
Reasons: ${reasons.join(", ")}
`;

  try {
    const response = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.5,
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error("AI Agent Error:", error.message);
    return "I'm here for you, but something went wrong. Please try again later.";
  }
}

module.exports = { generateHealthResponse };
