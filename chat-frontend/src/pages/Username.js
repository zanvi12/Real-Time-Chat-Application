import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Username = () => {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const handleEnter = () => {
    if (username.trim()) {
      navigate("/room", { state: { username } });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#1A1615] text-[#F5F1ED]">
      <div className="bg-[#eecdbf] bg-opacity-50 backdrop-blur-lg p-8 rounded-xl shadow-lg border border-[#F5F1ED] border-opacity-20">
        <h1 className="text-3xl font-bold mb-6">Enter Your Username</h1>
        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="p-3 w-64 text-center text-[#F5F1ED] bg-transparent border border-[#F5F1ED] border-opacity-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#734C3F]"
        />
        <button
          onClick={handleEnter}
          className="mt-4 p-3 w-full bg-[#734C3F] text-[#F5F1ED] rounded-lg hover:bg-[#6E3D34] transition duration-300"
        >
          Enter
        </button>
      </div>
    </div>
  );
};

export default Username;
