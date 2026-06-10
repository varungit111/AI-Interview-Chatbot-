// =============================
// Handles OpenAI GPT‑5.4‑mini API calls
// =============================

export async function botsReply({ history, jobTitle, API_URL, setChatHistory }) {
  // Convert into OpenAI format
  const formattedHistory = history.map(({ role, text }) => ({
    role,
    content: text,
  }));

  // prompt
  const systemInstruction = {
    role: "system",
    content: `You are an expert technical interviewer. Conduct a professional, realistic job interview for the position of "${jobTitle}".
- Ask exactly ONE interview question at a time.
- Wait for the user's answer before asking the next question.
- Provide brief, constructive feedback if needed.
- Stay strictly in character as a professional interviewer.`,
  };

  const fullPayload = [systemInstruction, ...formattedHistory];

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "gpt-5.4-mini",
        messages: fullPayload,
      }),
    });

    const data = await response.json();
    const aiText = data.choices[0].message.content.trim();

    // Replace "Thinking..." with AI reply
    setChatHistory((prev) => [...prev.filter((msg) => msg.text !== "Thinking..."), { role: "assistant", text: aiText }]);
  } catch (error) {
    console.error("API Error:", error);

    // Remove "Thinking..." if error occurs
    setChatHistory((prev) => prev.filter((msg) => msg.text !== "Thinking..."));
  }
}
