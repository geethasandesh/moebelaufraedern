"use client";

import { FormEvent, useState } from "react";

type FormErrors = Partial<Record<"name" | "email" | "message", string>>;

export function ContactForm() {
  const [errors, setErrors] = useState<FormErrors>({});
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    const nextErrors: FormErrors = {};

    if (name.length < 2) nextErrors.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Please enter a valid email.";
    if (message.length < 10) nextErrors.message = "Please add a little more detail.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSent(true);
      event.currentTarget.reset();
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-6">
      <div>
        <label htmlFor="name" className="mb-2 block text-xs uppercase tracking-[0.16em]">Name</label>
        <input id="name" name="name" type="text" className="w-full border-b border-zinc-300 bg-transparent py-3 outline-none focus:border-black" aria-describedby={errors.name ? "name-error" : undefined} />
        {errors.name && <p id="name-error" className="mt-2 text-sm text-red-700">{errors.name}</p>}
      </div>
      <div>
        <label htmlFor="email" className="mb-2 block text-xs uppercase tracking-[0.16em]">Email</label>
        <input id="email" name="email" type="email" className="w-full border-b border-zinc-300 bg-transparent py-3 outline-none focus:border-black" aria-describedby={errors.email ? "email-error" : undefined} />
        {errors.email && <p id="email-error" className="mt-2 text-sm text-red-700">{errors.email}</p>}
      </div>
      <div>
        <label htmlFor="topic" className="mb-2 block text-xs uppercase tracking-[0.16em]">I’m interested in</label>
        <select id="topic" name="topic" className="w-full border-b border-zinc-300 bg-transparent py-3 outline-none focus:border-black">
          <option>Standard box</option>
          <option>Modified box</option>
          <option>Future custom program</option>
          <option>Trade / volume inquiry</option>
        </select>
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block text-xs uppercase tracking-[0.16em]">Message</label>
        <textarea id="message" name="message" rows={4} className="w-full resize-none border-b border-zinc-300 bg-transparent py-3 outline-none focus:border-black" aria-describedby={errors.message ? "message-error" : undefined} />
        {errors.message && <p id="message-error" className="mt-2 text-sm text-red-700">{errors.message}</p>}
      </div>
      <button type="submit" className="mt-2 w-full bg-black px-6 py-4 text-sm uppercase tracking-[0.16em] text-white transition hover:bg-zinc-800">
        Send inquiry
      </button>
      {sent && <p role="status" className="border border-zinc-300 px-4 py-3 text-sm text-zinc-700">Thank you. Your sample inquiry has been validated and is ready for a future backend.</p>}
    </form>
  );
}
