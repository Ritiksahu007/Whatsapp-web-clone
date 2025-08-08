import React from "react";
import "./ChatList.css";

export default function ChatItem({ name, message, time, avatar }) {
  return (
    <div className="chat-item">
      <img src={avatar} alt={name} className="chat-avatar" />
      <div className="chat-info">
        <div className="chat-top">
          <span className="chat-name">{name}</span>
          <span className="chat-time">{time}</span>
        </div>
        <div className="chat-last-message">{message}</div>
      </div>
    </div>
  );
}
