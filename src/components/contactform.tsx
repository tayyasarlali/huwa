"use client";
import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("Sending...");
    const formData = new FormData(e.currentTarget);

    const res = await fetch("/api/contact", {
      method: "POST",
      body: formData,
    });

    if (res.ok) {
      setStatus("Message sent!");
      e.currentTarget.reset();
    } else {
      setStatus("Something went wrong.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 max-w-md">
      <input name="name" placeholder="Your Name" required className="border p-2 rounded" />
      <input name="email" type="email" placeholder="Your Email" required className="border p-2 rounded" />
      <textarea name="message" placeholder="Message" rows={4} required className="border p-2 rounded" />
      <button type="submit" className="bg-black text-white py-2 rounded">Send</button>
      {status && <p className="text-sm">{status}</p>}
    </form>
  );
}
