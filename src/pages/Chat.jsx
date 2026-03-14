import { useState } from "react";
import { personalData } from "../data/personalData";

export default function Chat() {
  const [chat, setChat] = useState([
    {
      role: "assistant",
      text: `Hi! I'm ${personalData.name}'s portfolio assistant.`,
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSend(e) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;

    const updated = [...chat, { role: "user", text }];
    setChat(updated);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(import.meta.env.VITE_AI_ENDPOINT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updated, personalData }),
      });

      const data = await res.json();

      if (!res.ok) {
        setChat((prev) => [
          ...prev,
          { role: "assistant", text: "AI request failed." },
        ]);
        setLoading(false);
        return;
      }

      setChat((prev) => [...prev, { role: "assistant", text: data.reply }]);
    } catch (err) {
      setChat((prev) => [
        ...prev,
        { role: "assistant", text: "Could not reach the AI service." },
      ]);
    }

    setLoading(false);
  }

  return (
    <div>
      <h1>AI Assistant</h1>

      <div className="card">
        {chat.map((m, i) => (
          <p key={i}>
            <strong>{m.role}:</strong> {m.text}
          </p>
        ))}

        <form onSubmit={handleSend} className="chatForm">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about skills, background, expertise..."
          />
          <button
            type="submit"
            disabled={loading}
            className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Thinking..." : "Send"}
          </button>
        </form>
      </div>
    </div>
  );
}
