import { useState } from "react";

export default function NewChat() {
  const [name, setName] = useState("");
  const [icebreaker, setIcebreaker] = useState("");

  const handleGenerateIcebreaker = () => {
    setIcebreaker(`Hey ${name || "friend"} 👋, how’s your day going?`);
  };

  const handleStartChat = () => {
    if (!name.trim()) return alert("Please enter a name!");
    alert(`New chat started with ${name}`);
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Start a New Chat</h2>
      <input
        className="border p-2 w-full rounded mb-3"
        placeholder="Enter participant name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <div className="flex gap-2">
        <button
          onClick={handleStartChat}
          className="px-4 py-2  rounded-lg"
        >
          Start Chat
        </button>
        <button
          onClick={handleGenerateIcebreaker}
          className="px-4 py-2 rounded-lg"
        >
          Generate Icebreaker
        </button>
      </div>

      {icebreaker && (
        <div className="mt-4 p-3 bg-blue-100 rounded-lg text-blue-700 text-sm">
          💡 Suggested Icebreaker: {icebreaker}
        </div>
      )}
    </div>
  );
}
