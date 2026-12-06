import { SITE } from "@/lib/site";
import Icon from "./Icon";

const MSG = "Hello, I would like to ask about an appointment.";

export default function FloatingContact() {
  return (
    <div className="fab" role="group" aria-label="Quick contact">
      <a className="fab-btn fab-wa" href={`https://wa.me/${SITE.clinicWhatsapp}?text=${encodeURIComponent(MSG)}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp (opens in a new tab)">
        <Icon name="whatsapp" size={26} /><span className="fab-label">WhatsApp</span>
      </a>
      <a className="fab-btn fab-call" href={`tel:${SITE.clinicPhone}`} aria-label={`Call the clinic on ${SITE.clinicPhoneDisplay}`}>
        <Icon name="phone" size={26} /><span className="fab-label">Call</span>
      </a>
    </div>
  );
}
