import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (res.ok) {
      setStatus("Message sent successfully ✅");
      setForm({ name: "", email: "", phone: "", message: "" });
    } else {
      setStatus(data.message || "Something went wrong ❌");
    }
  };

  return (
    <div className="glass max-w-xl mx-auto p-8">
      <h2 className="text-2xl font-bold mb-6">Contact Us</h2>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Your Name"
          className="w-full p-3 rounded bg-black/40"
          required
        />

        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Your Email"
          className="w-full p-3 rounded bg-black/40"
          required
        />

        <input
          name="phone"
          type="tel"
          value={form.phone}
          onChange={handleChange}
          placeholder="Contact Number"
          className="w-full p-3 rounded bg-black/40"
          required
        />

        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Your Message"
          rows="4"
          className="w-full p-3 rounded bg-black/40"
          required
        />

        <button
          type="submit"
          className="w-full py-3 bg-purple-600 rounded font-semibold hover:bg-purple-700 transition"
        >
          Send Message
        </button>

        {status && <p className="text-sm mt-2">{status}</p>}
      </form>
    </div>
  );
}
