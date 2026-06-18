import { useState } from "react";
import socket from "../services/socket";

function ChatBox({userId, receiverId}) {
    const [message, setMessage] = useState("");

    const sendMessage = () => {
        if(!message) return;

        socket.emit('send_message', {
            senderId: userId,
            receiverId,
            message,
        });
        setMessage("");
    };
    return(
        <div className="flex items-center bg-white border border-gray-200 rounded-full shadow-sm p-1.5 max-w-lg w-full transition-shadow focus-within:shadow-md focus-within:border-indigo-300">
            <input 
                value={message} 
                onChange={(e)=> setMessage(e.target.value)} 
                placeholder="Type your message..." 
                className="flex-grow bg-transparent px-4 py-2 text-gray-700 outline-none w-full"
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            />
            <button 
                onClick={sendMessage}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-full font-medium hover:shadow-lg transition-all active:scale-95 flex-shrink-0"
            >
                Send
            </button>
        </div>
    )
}

export default ChatBox;