import React, { useState, useRef, useEffect } from "react";
import "./BikeChatbot.css";

export default function BikeChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hey! 🏍️ Welcome to Bikers Garage. Ask me about bikes!" }
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const messagesEndRef = useRef(null);

  // 🧠 Simple chatbot logic
  const getBotReply = (text) => {
    const msg = text.toLowerCase();

    if (msg.includes("price")) {
      return "Our bikes range from Ksh 300,000 to Ksh 900,000 depending on model.";
    }

    if (msg.includes("sport")) {
      return "Sport bikes are fast and lightweight. Great for speed lovers!";
    }

    if (msg.includes("cruiser")) {
      return "Cruiser bikes are comfortable and perfect for long rides.";
    }

    if (msg.includes("recommend")) {
      return "I recommend a sport bike if you love speed, or a cruiser for comfort.";
    }

    if (msg.includes("hello") || msg.includes("hi")) {
      return "Hey there! 👋Welcome to Bikers  Garage  How can I help you today?";
    }

    if (msg.includes("hey") || msg.includes("hi")) {
      return "Hey there! 👋  Welcome to Bikers  Garage ,How can I help you today?";
    }

    return "I'm not sure about that yet 🤔, but I can help with bikes, prices, and recommendations!";
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");

    setTyping(true);

    setTimeout(() => {
      const botReply = {
        sender: "bot",
        text: getBotReply(input)
      };
      setMessages(prev => [...prev, botReply]);
      setTyping(false);
    }, 1000);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <>
      {/* Toggle Button */}
      <button className="chat-toggle" onClick={() => setOpen(!open)}>
        🏍️
      </button>

      {/* Chat Window */}
      {open && (
        <div className="chatbot-container">
          <div className="chat-window">

            <div className="chat-header">
              🏍️ Bikers Garage Assistant
            </div>

            <div className="chat-body">
              {messages.map((msg, i) => (
                <div key={i} className={`message ${msg.sender}`}>
                  {msg.text}
                </div>
              ))}

              {typing && <div className="typing">Typing...</div>}

              <div ref={messagesEndRef} />
            </div>

            <div className="chat-input">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about bikes..."
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              />
              <button onClick={sendMessage}>Send</button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}