import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const RoomSelection = () => {
  const { state } = useLocation();
  const username = state?.username || "";
  const navigate = useNavigate();

  const [roomCode, setRoomCode] = useState("");
  const [password, setPassword] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  const handleRoomAction = () => {
    if (roomCode.trim() && password.length === 4) {
      navigate("/chat", {
        state: { username, roomCode, password, isCreator: isCreating },
      });
    }
  };

  const handleRoomCodeChange = (e) => {
    // Allow only digits (0-9)
    const value = e.target.value;
    if (/^\d*$/.test(value)) {
      setRoomCode(value);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-[#1A1615] text-[#F5F1ED]">
      <div className="bg-[#eecdbf] bg-opacity-50 backdrop-blur-lg p-8 rounded-xl shadow-lg max-w-md w-full">
        <h1 className="text-2xl mb-4 font-semibold">{isCreating ? "Create a Room" : "Join a Room"}</h1>
        <input
          type="text"
          className="p-2 mb-2 rounded-lg text-[#1A1615] bg-[#F5F1ED] bg-opacity-80 focus:outline-none"
          placeholder="Room Code (Digits Only)"
          value={roomCode}
          onChange={handleRoomCodeChange}
        />
        <input
          type="password"
          className="p-2 mb-4 rounded-lg text-[#1A1615] bg-[#F5F1ED] bg-opacity-80 focus:outline-none"
          placeholder="4-digit PIN"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          onClick={handleRoomAction}
          className="bg-[#734C3F] text-[#F5F1ED] px-4 py-2 rounded w-full hover:bg-[#6E3D34] transition duration-200"
        >
          {isCreating ? "Create Room" : "Join Room"}
        </button>
        <button
          onClick={() => setIsCreating(!isCreating)}
          className="mt-4 bg-[#F5F1ED] text-[#1A1615] px-4 py-2 rounded w-full hover:bg-[#E0D8D1] transition duration-200"
        >
          {isCreating ? "Switch to Join Room" : "Switch to Create Room"}
        </button>
      </div>
    </div>
  );
};

export default RoomSelection;
