import { useState } from "react";
import { supabase } from "../services/supabaseClient";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("");

    const { error } = await supabase
      .from("contact_requests")
      .insert([{ name, email, message }]);

    if (error) {
      setStatus("Error sending message.");
      return;
    }

    setStatus("Message sent!");
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <div>
      <h1>Contact</h1>

      <form className="card" onSubmit={handleSubmit}>
        <label>
          Name
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>

        <label>
          Email
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>

        <label>
          Message
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
        </label>

        <button
          type="submit"
          className="rounded-md bg-blue-600 px-6 py-4 text-white hover:bg-blue-700"
        >
          Send
        </button>

        {status && <p className="small">{status}</p>}
      </form>
    </div>
  );
}
