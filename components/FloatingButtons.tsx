import { bookingUrl, callUrl, site } from "@/lib/site";
import { Phone, WhatsApp } from "./Icons";

/** WhatsApp and call shortcuts that stay in the corner of every page. */
export default function FloatingButtons() {
  return (
    <div className="floating">
      <a className="whatsapp" href={bookingUrl} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <WhatsApp size={30} />
      </a>
      <a className="call" href={callUrl} aria-label={`Call ${site.phoneDisplay}`}>
        <Phone size={26} />
      </a>
    </div>
  );
}
