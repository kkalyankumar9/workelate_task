import { Link } from "react-router-dom";
import ChatList from "./chatList";
import ChatWindow from "./chatWindow";

export default function Navbar() {
  return (
    <div>

  
    <nav className="sticky top-0 z-10 p-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex justify-between items-center shadow-md">
      <Link to="/" className="font-bold text-lg tracking-wide">Smart Chat</Link>
      <Link
        to="/new"
        className="bg-white text-blue-600 px-4 py-1.5 rounded-full text-sm font-semibold shadow hover:bg-gray-100 transition"
      >
        + New Chat
      </Link>
    </nav>
   
   
      </div>
  );
}
