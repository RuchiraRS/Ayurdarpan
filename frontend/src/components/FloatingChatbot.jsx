import React, { useState, useRef, useEffect } from "react";
import axios from "axios";

const FloatingChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", text: input };
    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/api/chat", {
        message: input,
      });

      const formatted = formatResponse(res.data.reply);

      const botMessage = {
        role: "bot",
        text: formatted,
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  // ✨ FORMAT RESPONSE CLEANLY
  const formatResponse = (text) => {
    return text.split(/\d+\.\s*/).filter(Boolean);
  };

  return (
    <>
      {/* Floating Button */}
      <button className="chat-btn" onClick={() => setIsOpen(!isOpen)}>
        💬
      </button>

      {isOpen && (
        <div className="chatbox">
          <div className="header">🌿 Ayurveda Assistant</div>

          <div className="messages">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`msg ${msg.role === "user" ? "user" : "bot"}`}
              >
                {Array.isArray(msg.text)
                  ? msg.text.map((line, idx) => (
                      <p key={idx}>• {line}</p>
                    ))
                  : msg.text}
              </div>
            ))}

            {loading && <div className="msg bot">Typing...</div>}
            <div ref={bottomRef} />
          </div>

          <div className="input-area">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about health..."
            />
            <button onClick={sendMessage}>➤</button>
          </div>
        </div>
      )}

      <style>{styles}</style>
    </>
  );
};

export default FloatingChatbot;

const styles = `
.chat-btn {
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: #4caf50;
  color: white;
  font-size: 24px;
  border: none;
  cursor: pointer;
}

.chatbox {
  position: fixed;
  bottom: 90px;
  right: 20px;
  width: 350px;
  height: 450px;
  background: white;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  box-shadow: 0 15px 40px rgba(0,0,0,0.2);
}

.header {
  padding: 25px;
  background: #4caf50;
  color: white;
  font-weight: 600;
  border-top-left-radius: 16px;
  border-top-right-radius: 16px;
}

.messages {
  flex: 1;
  padding: 12px;
  overflow-y: auto;
  background: #f9f9f9;
}

/* MESSAGE BUBBLES */
.msg {
  max-width: 75%;
  padding: 10px 14px;
  margin: 8px 0;
  border-radius: 14px;
  font-size: 14px;
}

.msg.user {
  background: #4caf50;
  color: white;
  margin-left: auto;
}

.msg.bot {
  background: #e0e0e0;
  color: black;
  margin-right: auto;
}

.msg p {
  margin: 4px 0;
}

/* INPUT */
.input-area {
  display: flex;
  padding: 10px;
  border-top: 1px solid #eee;
}

.input-area input {
  flex: 1;
  padding: 10px;
  border-radius: 10px;
  border: 1px solid #ddd;
}

.input-area button {
  margin-left: 8px;
  background: #4caf50;
  color: white;
  border: none;
  padding: 10px 14px;
  border-radius: 10px;
  cursor: pointer;
}
`;