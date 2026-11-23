import { site } from "@/config/site";
import { isSet } from "@/lib/placeholder";

/** Google Maps embed. Renders nothing until `site.mapEmbedUrl` is set. */
export function MapEmbed({ className = "" }: { className?: string }) {
  if (!isSet(site.mapEmbedUrl)) return null;

  return (
    <div className={`relative overflow-hidden rounded-sm border border-taupe/60 bg-sand ${className}`}>
      <iframe
        src={site.mapEmbedUrl}
        title={`Map showing the location of ${site.name}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 h-full w-full border-0"
        allowFullScreen
      />
    </div>
  );
}

export const hasMap = () => isSet(site.mapEmbedUrl);
