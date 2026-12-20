"use client";

import type { FormEvent } from "react";
import { whatsappUrl } from "@/lib/site";
import { WhatsApp } from "./Icons";

/** Sends the enquiry as a WhatsApp message, so the site needs no server and stores nothing. */
export default function EnquiryForm() {
  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = `Hi Hair Nation, my name is ${data.get("name")}.\n${data.get("message")}`;
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <form className="enquiry" onSubmit={send} data-reveal="left">
      <h2>Send Us an Enquiry</h2>
      <p>Fill this in and it opens in WhatsApp, ready to send.</p>
      <label>
        Your name
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        How can we help?
        <textarea name="message" rows={5} required />
      </label>
      <button className="btn" type="submit">
        <WhatsApp size={20} /> Send on WhatsApp
      </button>
    </form>
  );
}
