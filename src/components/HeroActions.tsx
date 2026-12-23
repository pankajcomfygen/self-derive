import { BookButton } from "@/components/BookButton";
import { Icon } from "@/components/Icon";
import { BtnArrow } from "@/components/SectionHead";
import type { Enquiry } from "@/lib/enquiry";
import { telHref, waHref } from "@/lib/site";

/** Book, WhatsApp and call buttons for inner-page heroes. */
export function HeroActions({ prefill, message }: { prefill?: Partial<Enquiry>; message?: string }) {
  return (
    <>
      <BookButton className="btn-flame" prefill={prefill}>
        Book Now
        <BtnArrow />
      </BookButton>
      <a href={waHref(message)} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
        <Icon name="whatsapp" className="size-[18px] text-wa" /> WhatsApp
      </a>
      <a href={telHref} className="btn-ghost-light">
        <Icon name="phone" className="size-4" /> Call
      </a>
    </>
  );
}
