import { site } from "@/config/site";
import { isSet } from "@/lib/placeholder";
import { Todo } from "./Todo";

export function hasAddress() {
  return isSet(site.address.street) && isSet(site.address.city);
}

export function AddressBlock({ dark = false }: { dark?: boolean }) {
  const { street, city, province, postalCode } = site.address;

  if (!hasAddress()) {
    return <Todo label="salon address" dark={dark} />;
  }

  const line2 = [city, [province, postalCode].filter(isSet).join(" ")].filter(isSet).join(", ");

  return (
    <address className="not-italic leading-relaxed">
      {street}
      <br />
      {line2}
    </address>
  );
}
