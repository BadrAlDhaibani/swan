import { site } from "@/config/site";
import { isSet } from "@/lib/placeholder";
import { FacebookIcon, InstagramIcon, TikTokIcon } from "./Icons";

const networks = [
  { key: "instagram", label: "Instagram", Icon: InstagramIcon },
  { key: "facebook", label: "Facebook", Icon: FacebookIcon },
  { key: "tiktok", label: "TikTok", Icon: TikTokIcon },
] as const;

export function activeSocials() {
  return networks.filter((n) => isSet(site.socials[n.key]));
}

/** Social icons. Any network with an empty URL is hidden; renders nothing if all are empty. */
export function SocialLinks({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  const links = activeSocials();
  if (links.length === 0) return null;

  return (
    <ul className={`flex gap-3 ${className}`}>
      {links.map(({ key, label, Icon }) => (
        <li key={key}>
          <a
            href={site.socials[key]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${site.name} on ${label}`}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${
              dark
                ? "border-gold-light/50 text-gold-light hover:bg-cream/10"
                : "border-gold/60 text-bronze hover:bg-gold-light/30"
            }`}
          >
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  );
}
