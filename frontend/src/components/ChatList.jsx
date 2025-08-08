// frontend/src/components/ChatList.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ChatList.css";

export default function ChatList({ setSelectedChat }) {
  const [chats, setChats] = useState([]);

  useEffect(() => {
    // Get all messages and group by sender (simple chat-list)
    axios.get("http://localhost:5000/api/messages")
      .then(res => {
        const messages = res.data || [];
        // group by sender
        const grouped = messages.reduce((acc, msg) => {
          const key = msg.sender || "unknown";
          if (!acc[key]) acc[key] = [];
          acc[key].push(msg);
          return acc;
        }, {});
        // map to chat objects sorted by latest timestamp
        const chatArr = Object.keys(grouped).map(sender => {
          const msgs = grouped[sender].sort((a,b) => new Date(b.timestamp) - new Date(a.timestamp));
          return {
            id: sender,
            name: sender, // change to display name if you have one
            lastMessage: msgs[0]?.content || "",
            avatar: "/default-avatar.png",
            lastTimestamp: msgs[0]?.timestamp
          };
        }).sort((a,b) => new Date(b.lastTimestamp) - new Date(a.lastTimestamp));
        setChats(chatArr);
      })
      .catch(err => console.error("ChatList fetch error:", err));
  }, []);

  return (
    <div className="chat-list">
      {chats.map(chat => (
        <div
          key={chat.id}
          className="chat-list-item"
          onClick={() => setSelectedChat(chat)}
        >
          <img src={chat.avatar || "/default-avatar.png"} alt="" className="avatar" />
          <div className="chat-info">
            <h4>{chat.name}</h4>
            <p>{chat.lastMessage}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
