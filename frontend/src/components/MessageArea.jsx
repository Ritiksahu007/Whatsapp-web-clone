import React from "react";
import "./MessageArea.css";
import MessageBubble from "./MessageBubble";

export default function MessageArea() {
  const messages = [
    { id: 1, text: "Hello!", sender: "me" },
    { id: 2, text: "Hi, how are you?", sender: "them" },
    { id: 3, text: "I’m good, thanks!", sender: "me" },
  ];

  return (
    <div className="message-area">
      <div className="message-header">
        <img
          src="https://i.pravatar.cc/40?img=1"
          alt="Contact"
          className="chat-avatar"
        />
        <span>Ritik</span>
      </div>

      <div className="messages">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} {...msg} />
        ))}
      </div>

      <div className="message-input">
        <input type="text" placeholder="Type a message" />
        <button>Send</button>
      </div>
    </div>
  );
}
