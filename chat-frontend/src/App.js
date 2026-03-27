import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Username from "./pages/Username";
import RoomSelection from "./pages/RoomSelection";
import Chat from "./pages/chat";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Username />} />
        <Route path="/room" element={<RoomSelection />} />
        <Route path="/chat" element={<Chat />} />
      </Routes>
    </Router>
  );
}

export default App;
