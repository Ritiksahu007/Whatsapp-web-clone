// frontend/src/components/MessageInput.jsx
import { useState } from "react";
import axios from "axios";

const CURRENT_USER = "919876543210";

export default function MessageInput({ onMessageSent, chatId }) {
  const [text, setText] = useState("");

  const sendMessage = async () => {
    if (!text.trim()) return;
    try {
      // include receiver info if you want, e.g., meta_msg_id or to: chatId
      await axios.post("http://localhost:5000/api/messages", {
        sender: CURRENT_USER,
        content: text,
        meta_msg_id: chatId || null
      });
      setText("");
      if (onMessageSent) onMessageSent();
    } catch (err) {
      console.error("Send message error:", err);
    }
  };

  return (
    <div className="message-input">
      <input
        type="text"
        placeholder="Type a message..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}
