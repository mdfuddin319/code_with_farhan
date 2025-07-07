import { useEffect, useState } from "react";
import { addContext, fetchContext } from "../lib/api";
import Navbar from "../components/Navbar";

export default function ContextPage() {
  const [content, setContent] = useState("");
  const [source, setSource] = useState("Notes");
  const [entries, setEntries] = useState([]);

  const handleSubmit = async () => {
    await addContext({ content, source });
    setContent("");
    fetchContext().then((res) => setEntries(res.data));
  };

  useEffect(() => {
    fetchContext().then((res) => setEntries(res.data));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-2xl mx-auto p-4">
        <h2 className="text-xl font-semibold mb-4">Daily Context Input</h2>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Enter message, email or note"
          className="w-full border p-2 mb-2"
        />
        <select
          value={source}
          onChange={(e) => setSource(e.target.value)}
          className="border p-2 mb-2"
        >
          <option>Notes</option>
          <option>Email</option>
          <option>WhatsApp</option>
        </select>
        <button
          onClick={handleSubmit}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Add Context
        </button>

        <h3 className="mt-6 font-bold">Context History</h3>
        <ul className="list-disc pl-5 mt-2">
          {entries.map((e: any) => (
            <li key={e.id}>
              <strong>{e.source}:</strong> {e.content}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
