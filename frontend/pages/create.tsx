import { useState } from "react";
import { addTask, getAiSuggestions } from "../lib/api";
import Navbar from "../components/Navbar";

// pages/create.tsx (frontend)
import { addTask } from '../lib/api';

await addTask({
  title: "Finish assignment",
  description: "Due tonight, need to submit by 11:55 PM",
});

export default function CreateTask() {
  const [form, setForm] = useState({ title: "", description: "" });
  const [aiText, setAiText] = useState("");

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    await addTask(form);
    alert("Task added!");
  };

  const handleAI = async () => {
    const res = await getAiSuggestions();
    setAiText(res.data.suggestions);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="max-w-2xl mx-auto p-4">
        <h2 className="text-xl font-semibold mb-4">Create Task</h2>
        <input
          name="title"
          placeholder="Title"
          className="w-full p-2 border mb-2"
          value={form.title}
          onChange={handleChange}
        />
        <textarea
          name="description"
          placeholder="Description"
          className="w-full p-2 border mb-2"
          value={form.description}
          onChange={handleChange}
        />
        <button
          onClick={handleSubmit}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Save Task
        </button>
        <button
          onClick={handleAI}
          className="ml-2 bg-purple-600 text-white px-4 py-2 rounded"
        >
          Get AI Suggestions
        </button>

        {aiText && (
          <div className="mt-4 p-2 bg-gray-100 rounded text-sm whitespace-pre-wrap">
            <strong>AI Suggestions:</strong>
            <p>{aiText}</p>
          </div>
        )}
      </div>
    </div>
  );
}

// pages/create.tsx
const res = await getAiSuggestions(); // triggers /tasks/ai_suggestions/
