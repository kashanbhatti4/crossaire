import { permanentRedirect } from "next/navigation";

export default function ContactRedirectPage() {
  permanentRedirect("/request-a-quote");
}
