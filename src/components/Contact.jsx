import React, { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Invalid email";
    if (!form.message.trim()) e.message = "Message is required";
    return e;
  }

  async function onSubmit(ev) {
    ev.preventDefault();
    setMsg("");
    setErr("");
    const errors = validate();
    if (Object.keys(errors).length) {
      setErr(Object.values(errors).join(" • "));
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://192.168.43.82:8080/messages.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.success) {
        setMsg("✅ Thank you! Your message was sent successfully.");
        setForm({ name: "", email: "", message: "" });
      } else {
        setErr(data.error || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setErr("⚠️ Server error. Please try again later.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <h2 className="section-title">Let's Connect</h2>
        <p className="subtle">Tell me a bit about your project — I typically respond within 24 hours.</p>

        <div className="card contact-wrap shadow-hover" style={{ padding: 24, maxWidth: 600, margin: "auto" }}>
          <form className="form" onSubmit={onSubmit} noValidate>
            <input
              type="text"
              placeholder="Your name"
              value={form.name}
              required
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              type="email"
              placeholder="Your email"
              value={form.email}
              required
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <textarea
              placeholder="Your message"
              rows={5}
              value={form.message}
              required
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            <div className="actions" style={{ marginTop: 16 }}>
              <button className="btn" type="submit" disabled={loading}>
                {loading ? "Sending..." : "Send Message"}
              </button>
              <span className="note">No spam. Ever.</span>
            </div>

            {msg && <div className="note" style={{ color: "#4ade80", marginTop: 12 }}>{msg}</div>}
            {err && <div className="note" style={{ color: "#f87171", marginTop: 12 }}>{err}</div>}
          </form>
        </div>
      </div>
    </section>
  );
}
