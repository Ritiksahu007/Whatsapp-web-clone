// frontend/src/components/ChatWindow.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ChatWindow.css";
import MessageInput from "./MessageInput";

const CURRENT_USER = "919876543210"; // match MessageInput sender

export default function ChatWindow({ selectedChat }) {
  const [messages, setMessages] = useState([]);

  const fetchMessagesForChat = () => {
    if (!selectedChat) return;
    axios.get("http://localhost:5000/api/messages")
      .then(res => {
        const all = res.data || [];
        // filter by sender OR recipient – depends on your data model;
        // here we show messages where sender === chat.id OR sender === CURRENT_USER assuming two-way
        const related = all.filter(m => m.sender === selectedChat.id || m.sender === CURRENT_USER);
        // sort asc by timestamp
        related.sort((a,b) => new Date(a.timestamp) - new Date(b.timestamp));
        setMessages(related);
      })
      .catch(err => console.error("ChatWindow fetch error:", err));
  };

  useEffect(() => {
    fetchMessagesForChat();
    // optionally poll / use websockets; here we just refetch when selectedChat changes
  }, [selectedChat]);

  if (!selectedChat) return <div className="chat-window empty">Select a chat</div>;

  return (
    <div className="chat-window">
      <div className="chat-header">
        <h3>{selectedChat.name}</h3>
      </div>
      <div className="chat-messages">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`chat-message ${msg.sender === CURRENT_USER ? "sent" : "received"}`}
          >
            {msg.content}
            <div className="msg-time">{new Date(msg.timestamp).toLocaleTimeString()}</div>
          </div>
        ))}
      </div>

      <MessageInput onMessageSent={fetchMessagesForChat} chatId={selectedChat.id} />
    </div>
  );
}
