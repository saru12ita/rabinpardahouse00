import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/site/PageIntro";
import { ContactDetails } from "@/components/site/ContactDetails";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact Us", "Call, WhatsApp or visit our curtain and blinds shop in Bharatpur, Chitwan, Nepal."),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageIntro eyebrow="Contact" title="Let's talk about your windows">
        Call us, send a WhatsApp message or visit the shop for fabric samples and a free consultation.
      </PageIntro>
      <section className="container-site py-14 sm:py-20"><ContactDetails /></section>
    </>
  );
}
