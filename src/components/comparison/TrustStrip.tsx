import { TRUST_ITEMS } from "@/content/comparison";
import { TrustItem } from "./TrustItem";

export function TrustStrip() {
  return (
    <div className="trust">
      {TRUST_ITEMS.map((item, index) => (
        <TrustItem key={item.icon} {...item} delay={index * 0.12} />
      ))}
    </div>
  );
}
