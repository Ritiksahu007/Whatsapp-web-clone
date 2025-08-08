import React from "react";
import ChatList from "./ChatList";
import "./Siderbar.css";

export default function Sidebar({ setSelectedChat }) {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <img
          src="/default-avatar.png"
          alt="Profile"
          className="profile-avatar"
        />
      </div>
      <div className="sidebar-search">
        <input type="text" placeholder="Search or start new chat" />
      </div>
      <ChatList setSelectedChat={setSelectedChat} />
    </div>
  );
}
