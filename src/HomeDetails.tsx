import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { MESSENGER_URL, PHONE } from "./catalog";

export function HomeContact() {
  return (
    <aside id="contact" className="container home-contact">
      <div>
        <MessageCircle size={22} />
        <p>
          Хамтдаа сонгоё.<span>Танд туслахдаа таатай байна.</span>
        </p>
      </div>
      <a href={`tel:+976${PHONE}`}>
        <Phone size={16} />
        7272 9909
      </a>
      <a
        href={MESSENGER_URL}
        target="_blank"
        rel="noreferrer"
        className="text-link"
      >
        Зурвас бичих <ArrowUpRight size={18} />
      </a>
    </aside>
  );
}
