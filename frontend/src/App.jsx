import React, { useRef, useEffect, useState } from "react";
import styles from "./App.module.css";

function App() {
  // ===============================================================
  // Hard‑coding the initial messages into useState rather than HTML
  // ===============================================================
  const [messages, setMessages] = useState([
    { text: "Tell me about yourself...", sender: "ai" },
    { text: "I'm ready!", sender: "user" },
  ]);

  // This handles the user's input message
  const [userMessage, setUserMessage] = useState("");

  // =========================================================
  // Handles the form submission when the user sends a message
  // =========================================================
  function handleSubmit(e) {
    e.preventDefault();

    // Keeps the previous messages and adds the new message to the chat
    setMessages((prev) => [...prev, { text: userMessage, sender: "user" }]);

    // Clears the input area
    setUserMessage("");
  }
  // =========================================================

  // Handles Autoscroll when messaging
  const messagesEndRef = useRef(null);

  // Auto-scroll with additional messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <>
      <main className={styles.main}>
        <h1>brAIn-bot Interviewer</h1>

        {/* Job title input */}
        <form className={styles.jobTitle}>
          Job Title:
          <input type="text" />
        </form>

        {/* Chat messages */}
        <div className={styles.messageContainer}>
          {messages.map((message, index) => (
            <p key={index} className={message.sender === "ai" ? styles.messageAI : styles.messageUser}>
              {message.text}
            </p>
          ))}
          {/* Autoscroll Element */}
          <div ref={messagesEndRef} />
        </div>

        {/* Where the user types their reply and submits it */}
        <form className={styles.inputForm} onSubmit={handleSubmit}>
          <input type="text" placeholder="Message" value={userMessage} onChange={(e) => setUserMessage(e.target.value)} />

          <input type="submit" value="Send" className={styles.submitBtn} />
        </form>
      </main>
    </>
  );
}

export default App;
