// =============================
// Handles API calls to our backend interview endpoint
// =============================

export async function botsReply({
  history,
  jobTitle,
  API_URL,
  setChatHistory,
}) {
  // Count how many times the user has answered
  const answerCount = history.filter((msg) => msg.role === "user").length;

  // Format messages for your backend
  const messages = history
    .filter((msg) => msg.text !== "Thinking...")
    .map(({ role, text }) => ({
      sender: role === "user" ? "Candidate" : "Interviewer",
      text,
    }));

  try {
    // Convert frontend chat history -> backend format
    const formattedHistory = history.map(({ role, text }) => ({
      sender: role,
      text,
    }));

    // Send request to backend
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jobTitle, messages, answerCount }),
    });

    const data = await response.json();

    // Read the reply from our backend
    const aiText = data.reply;

    // Replace "Thinking..." with AI reply
    setChatHistory((prev) => [
      ...prev.filter((msg) => msg.text !== "Thinking..."),
      { role: "assistant", text: aiText },
    ]);
  } catch (error) {
    console.error("API Error:", error);

    // Remove "Thinking..." if error occurs
    setChatHistory((prev) => prev.filter((msg) => msg.text !== "Thinking..."));
  }
}
