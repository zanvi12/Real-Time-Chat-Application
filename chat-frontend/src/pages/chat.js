import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

const Chat = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { username, roomCode, password, isCreator } = state || {};

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (!username || !roomCode) {
      navigate("/");
      return;
    }

    if (isCreator) {
      socket.emit("create_room", { roomCode, username, password });
    } else {
      socket.emit("join_room", { roomCode, username, password });
    }

    socket.on("error", (error) => {
      alert(error);
      navigate("/room");
    });

    socket.on("update_users", (roomUsers) => {
      setUsers([...new Set(roomUsers)]); // Removes duplicate usernames
    });

    socket.on("receive_message", (messageData) => {
      setMessages((prev) => [...prev, messageData]);
    });

    return () => {
      socket.off("receive_message");
      socket.off("update_users");
    };
  }, [navigate, username, roomCode, isCreator, password]);

  const sendMessage = () => {
    if (message.trim()) {
      socket.emit("send_message", { roomCode, username, message });
      setMessage("");
    }
  };

  return (
    <div className="flex h-screen">
      <div className="w-1/4 bg-[#1A1615] text-[#F5F1ED] p-4">
        <h2>Users in Room</h2>
        {users.map((user, index) => (
          <p key={index}>{user}</p>
        ))}
      </div>
      <div className="flex-grow flex flex-col bg-[#F5F1ED] text-[#1A1615]"> {/* Chat Area */}
        <div className="p-4 bg-[#1A1615] flex justify-between items-center"> {/* Top Bar */}
          <h2 className="text-lg font-bold flex-grow text-center text-[#F5F1ED]">Room: {roomCode}</h2>
          <button
            onClick={() => navigate("/")}
            className="bg-[#734C3F] text-[#F5F1ED] px-4 py-2 rounded hover:bg-[#6E3D34] transition duration-200"
          >
            Exit
          </button>
        </div>
        <div className="flex-grow p-4 overflow-auto bg-[#e4c3a3] bg-opacity-50 backdrop-blur-lg rounded-2xl shadow-lg">
          {messages.map((msg, index) => (
            <p key={index} className="mb-2">
              <strong>{msg.username}:</strong> {msg.message}
            </p>
          ))}
        </div>
        <div className="p-4 bg-[#1A1615] flex items-center">
          <button
            onClick={sendMessage}
            className="bg-[#734C3F] text-[#F5F1ED] px-4 py-2 rounded mr-2 hover:bg-[#6E3D34] transition duration-200"
          >
            Send
          </button>
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="flex-grow p-2 rounded bg-[#F5F1ED] text-[#1A1615] focus:outline-none"
            placeholder="Type a message"
          />
        </div>
      </div>
    </div>
  );
};

export default Chat;
