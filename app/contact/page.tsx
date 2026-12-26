import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";
import { FaqSection } from "@/components/FaqSection";
import { FooterSection } from "@/components/FooterSection";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Contact — RevivalStep",
  description:
    "Contact the RevivalStep team about local church pilots, prayer-walk events, privacy, or early access, and browse frequently asked questions.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-black px-3 text-foreground">
      <Navbar />
      <main>
        <ContactSection />
        <FaqSection />
      </main>
      <FooterSection />
    </div>
  );
}
