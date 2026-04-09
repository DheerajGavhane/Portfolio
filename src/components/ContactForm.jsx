import React, { useState } from "react";
import emailjs from "@emailjs/browser";

const initialForm = { name: "", email: "", message: "" };

function ContactForm() {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState({ type: "", text: "" });
  const [sending, setSending] = useState(false);

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const onChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: "", text: "" });

    if (!serviceId || !templateId || !publicKey) {
      // Fallback: use mailto when emailjs is missing
      window.location.href = `mailto:dhanrajgavhane1@gmail.com?subject=Contact via Portfolio&body=From: ${formData.name} - ${formData.email}%0D%0A%0D%0A${formData.message}`;
      setStatus({ type: "success", text: "Opened your default email client." });
      setFormData(initialForm);
      return;
    }

    try {
      setSending(true);
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        publicKey
      );
      setStatus({ type: "success", text: "Message sent successfully." });
      setFormData(initialForm);

    } catch (error) {
      setStatus({
        type: "error",
        text: "Something went wrong while sending. Please try again.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-4 rounded-2xl border border-white/10 bg-slate-900/60 p-5 md:p-6"
    >
      <div>
        <label className="mb-1 block text-sm text-slate-300" htmlFor="name">
          Name
        </label>
        <input
          id="name"
          name="name"
          value={formData.name}
          onChange={onChange}
          required
          className="interactive w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-slate-100 outline-none ring-cyan-400 transition focus:ring-2"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm text-slate-300" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          type="email"
          name="email"
          value={formData.email}
          onChange={onChange}
          required
          className="interactive w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-slate-100 outline-none ring-cyan-400 transition focus:ring-2"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm text-slate-300" htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={onChange}
          required
          rows={5}
          className="interactive w-full resize-none rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-slate-100 outline-none ring-cyan-400 transition focus:ring-2"
        />
      </div>

      <button
        type="submit"
        disabled={sending}
        className="interactive rounded-lg bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:opacity-60"
      >
        {sending ? "Sending..." : "Send Message"}
      </button>

      {status.text && (
        <p
          className={`text-sm ${
            status.type === "success" ? "text-emerald-300" : "text-orange-300"
          }`}
        >
          {status.text}
        </p>
      )}
    </form>
  );
}

export default ContactForm;
