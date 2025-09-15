import { Link } from "react-router-dom";
import { chats } from "../Data/chats";

export default function ChatList() {
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Chats</h2>
      <div className="space-y-3">
        {chats.map((chat) => (
          <Link
            key={chat.id}
            to={`/chat/${chat.id}`}
            className="flex justify-between items-center bg-gray-100 p-3 rounded-lg shadow hover:bg-gray-200"
          >
            <div>
              <p className="font-semibold">{chat.name}</p>
              <p className="text-sm text-gray-600">{chat.lastMessage}</p>
            </div>
            <span className="text-xs text-gray-500">{chat.time}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
