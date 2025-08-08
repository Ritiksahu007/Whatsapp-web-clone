import React from "react";
import "./MessageBubble.css";

export default function MessageBubble({ text, sender }) {
  return (
    <div className={`message-bubble ${sender === "me" ? "sent" : "received"}`}>
      {text}
    </div>
  );
}
