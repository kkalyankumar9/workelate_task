import { useParams } from "react-router-dom";
import { chats } from "../Data/chats";
import { useState } from "react";

export default function ChatWindow() {
  const { id } = useParams();
  const chat = chats.find((c) => c.id === Number(id));
  const [summary, setSummary] = useState("");
  const [smartReply, setSmartReply] = useState("");

  if (!chat) return <p className="p-4">Chat not found</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Chat with {chat.name}</h2>

      <div className="space-y-2 mb-6">
        {chat.messages.map((msg, idx) => (
          <div
            key={idx}
            className={`p-2 rounded-lg max-w-xs ${
              msg.from === "You"
                ? "bg-blue-500 text-white ml-auto"
                : "bg-gray-200"
            }`}
          >
            <p>{msg.text}</p>
            <span className="block text-xs opacity-70">{msg.from}</span>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => setSummary("This conversation is about making plans.")}
          className="px-3 py-2 bg-green-500 text-white rounded-lg"
        >
          Summarize Thread
        </button>
        <button
          onClick={() =>
            setSmartReply("Sure! That works for me 😊")
          }
          className="px-3 py-2 bg-purple-500 text-white rounded-lg"
        >
          Smart Reply Suggestion
        </button>
      </div>

      {summary && (
        <div className="mt-4 p-3 bg-green-100 rounded-lg text-sm text-green-700">
          📌 Summary: {summary}
        </div>
      )}
      {smartReply && (
        <div className="mt-2 p-3 bg-purple-100 rounded-lg text-sm text-purple-700">
          💡 Suggested Reply: {smartReply}
        </div>
      )}
    </div>
  );
}
