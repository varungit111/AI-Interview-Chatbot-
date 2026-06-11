import React, { useRef, useEffect, useState } from "react";
import styles from "./App.module.css";
import turnersLogo from "./assets/turnersLogo.png";

import ChatbotPopup from "./components/ChatbotPopup.jsx";

// API logic extracted in its own file
import { botsReply } from "./components/botsReply.js";

function App() {
  // =====================
  // ChatBot Popup
  // =====================
  const [showChatbot, setShowChatbot] = useState(false);
  // =====================
  // Job Title State
  // =====================
  const [jobTitle, setJobTitle] = useState("");

  // =====================
  // Chat History (OpenAI format)
  // =====================
  const [chatHistory, setChatHistory] = useState([]);

  // This handles the user's input message
  const [userMessage, setUserMessage] = useState("");

  // API URL
  const API_URL = "http://localhost:5001/api/interview";

  // =====================
  // Handle Job Title Submit
  // =====================
  const handleJobTitleSubmit = (e) => {
    e.preventDefault();

    if (!jobTitle.trim()) {
      alert("Please enter a job title before starting the interview.");
      return;
    }

    // Reset chat for a fresh interview.
    setChatHistory([
      {
        role: "assistant",
        text: `Great — let's begin your ${jobTitle} interview.`,
      },
    ]);
  };

  // =========================================================
  // Handles the form submission when the user sends a message
  // =========================================================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!jobTitle.trim()) {
      alert("Please enter a job title before sending a message.");
      return;
    }

    if (!userMessage.trim()) return;

    // Add user message + temporary "Thinking..."
    const newHistory = [
      ...chatHistory,
      { role: "user", text: userMessage },
      { role: "assistant", text: "Thinking..." },
    ];

    setChatHistory(newHistory);

    // API logic moved to separate file
    await botsReply({
      history: newHistory,
      jobTitle,
      API_URL,
      setChatHistory,
    });

    // Clears the input area
    setUserMessage("");
  };

  // Handles Autoscroll when messaging
  const messagesEndRef = useRef(null);

  // Auto-scroll with additional messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);

  return (
    <>
      <ChatbotPopup showChatbot={showChatbot} setShowChatbot={setShowChatbot}>
        <main className={styles.main}>
          <header className={styles.header}>
            <img src={turnersLogo} alt="logo" style={{ width: 70 }} />
            <div className={styles.contactBlock}>
              <h2>brAIn-bot</h2>
              <p>Tina and Tom from Turners</p>
            </div>
          </header>

          {/* Job title input */}
          <form className={styles.jobTitle} onSubmit={handleJobTitleSubmit}>
            <label>Job Title:</label>
            <input
              type="text"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              placeholder="e.g., Junior Developer"
            />
          </form>

          {/* Messages Container */}
          <div className={styles.messageContainer}>
            {chatHistory.map((message, index) => (
              <p
                key={index}
                className={
                  message.role === "assistant"
                    ? styles.messageAI
                    : styles.messageUser
                }
              >
                {message.text}
              </p>
            ))}
            {/* Autoscroll Element */}
            <div ref={messagesEndRef} />
          </div>

          {/* Where the user types their reply and submits it */}
          <form className={styles.inputForm} onSubmit={handleSubmit}>
            <textarea
              placeholder="Message..."
              value={userMessage}
              onChange={(e) => setUserMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
              className={styles.messageInput}
            />

            <button type="submit" className={styles.sendBtn}>
              ➤
            </button>
          </form>
        </main>
      </ChatbotPopup>
    </>
  );
}

export default App;
