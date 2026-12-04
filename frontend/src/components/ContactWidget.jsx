import { FiArrowUpRight, FiMessageCircle } from "react-icons/fi";
import { SiTelegram, SiWhatsapp } from "react-icons/si";
import s from "./ContactWidget.module.css";

const contacts = [
  {
    label: "WhatsApp",
    detail: "+1 (504) 655-5411",
    href: "https://wa.me/15046555411?text=Hello%20Capitvance%20support",
    Icon: SiWhatsapp,
    className: s.whatsapp,
  },
  {
    label: "Telegram",
    detail: "Message our support team",
    href: "https://t.me/capitavance_customersupport",
    Icon: SiTelegram,
    className: s.telegram,
  },
];

export default function ContactWidget() {
  return (
    <aside className={s.widget} aria-label="Contact support">
      <div className={s.heading}>
        <span className={s.headingIcon}><FiMessageCircle /></span>
        <span>Contact support</span>
      </div>
      <div className={s.links}>
        {contacts.map(({ label, detail, href, Icon, className }) => (
          <a
            className={`${s.link} ${className}`}
            href={href}
            key={label}
            target="_blank"
            rel="noreferrer"
          >
            <Icon className={s.serviceIcon} aria-hidden="true" />
            <span className={s.copy}>
              <strong>{label}</strong>
              <small>{detail}</small>
            </span>
            <FiArrowUpRight className={s.arrow} aria-hidden="true" />
          </a>
        ))}
      </div>
    </aside>
  );
}