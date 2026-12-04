import { FaWhatsapp, FaLinkedin, FaGithub } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

export const EMAIL = "rahmanumardi@gmail.com";

// Brand colours. WhatsApp uses its darker teal (#128C7E) because the bright #25D366
// is too faint on the light background (below 3:1 contrast for an icon).
export const socialItems = [
  { href: "https://www.linkedin.com/in/rahman-umardi-9a750b25b/", label: "LinkedIn", icon: FaLinkedin, color: "#0A66C2" },
  { href: "https://github.com/RhmnDev14", label: "GitHub", icon: FaGithub, color: "#181717" },
  { href: "https://wa.me/6281284502736", label: "WhatsApp", icon: FaWhatsapp, color: "#128C7E" },
  { href: `mailto:${EMAIL}`, label: "Gmail", icon: SiGmail, color: "#EA4335" },
];
