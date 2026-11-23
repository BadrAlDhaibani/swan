import { site } from "@/config/site";

/** tel: and sms: links, always built from the site config. */
export const telHref = `tel:${site.phoneHref}`;
export const smsHref = `sms:${site.phoneHref}`;
