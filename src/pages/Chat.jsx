import { useState } from "react";
import ChatBox from "../components/ChatBox";

function Chat() {
  const [messages, setMessages] = useState([]);

  const userId = "USER_ID";
  const adminId = "ADMIN_ID";

  return (
    <div>

      <h1>Chat System</h1>

      <div>
        {messages.map((msg, i) => (
          <p key={i}>  {msg.message}   </p>
        ))}
      </div>

      <ChatBox   userId={userId}   receiverId={adminId}  />

    </div>
  );
}

export default Chat;