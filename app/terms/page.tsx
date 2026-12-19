import type { Metadata } from "next";
import {
  LegalPageLayout,
  type LegalSection,
} from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Terms and Conditions — RevivalStep",
  description:
    "Terms and Conditions governing the use of RevivalStep's website, waitlist, mobile application, and church prayer-walk features.",
};

const TERMS_SECTIONS: LegalSection[] = [
  {
    id: "acceptance",
    title: "Acceptance of Terms",
    content: (
      <>
        <p>
          By accessing the RevivalStep website, joining our early-pilot
          waitlist or newsletter, or using the RevivalStep mobile application
          (collectively, the &ldquo;Service&rdquo;), you agree to be bound by
          these Terms and Conditions (&ldquo;Terms&rdquo;).
        </p>
        <p>
          If you are using the Service on behalf of a church, ministry, or
          prayer network, you represent that you have authority to bind that
          organization to these Terms. If you do not agree, please discontinue
          using the Service.
        </p>
      </>
    ),
  },
  {
    id: "eligibility",
    title: "Eligibility & Account Responsibilities",
    content: (
      <>
        <p>
          You must be at least 13 years old (or the minimum age of digital
          consent in your jurisdiction) to use RevivalStep. Users under 18
          should participate with parental or guardian awareness.
        </p>
        <p>
          You are responsible for maintaining the confidentiality of your login
          credentials and for all activity conducted under your account. Please
          notify us immediately if you suspect unauthorized access.
        </p>
      </>
    ),
  },
  {
    id: "prayer-walk-safety",
    title: "Safe Use During Prayer Walks",
    content: (
      <>
        <p>
          RevivalStep is designed to encourage personal and community prayer
          walks. Your physical safety always comes first:
        </p>
        <ul className="list-disc space-y-1.5 pl-5 text-zinc-300">
          <li>
            Stay alert to traffic, weather, terrain, and your surroundings at
            all times—never stare at your screen while crossing streets or
            driving.
          </li>
          <li>
            Respect private property, local laws, curfews, and public access
            rules during every walk.
          </li>
          <li>
            Do not rely on RevivalStep for emergency navigation, medical
            tracking, or fitness certification.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "community-guidelines",
    title: "Community Guidelines & Moderation",
    content: (
      <>
        <p>
          Shared prayer requests, testimonies, and church or city group spaces
          are moderated to keep RevivalStep welcoming, respectful, and
          Christ-centered. You agree not to post content that:
        </p>
        <ul className="list-disc space-y-1.5 pl-5 text-zinc-300">
          <li>
            Harasses, defames, threatens, or discriminates against any person or
            group.
          </li>
          <li>
            Publishes another person&apos;s private address, exact route, or
            sensitive personal details without consent.
          </li>
          <li>
            Contains spam, unauthorized commercial solicitation, malware, or
            impersonation of churches or leaders.
          </li>
        </ul>
        <p>
          We reserve the right to review, hide, or remove content and suspend
          accounts that violate these guidelines.
        </p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property",
    content: (
      <>
        <p>
          All RevivalStep branding, logos, interface designs, software code, and
          original curated content are owned by RevivalStep or its licensors and
          protected by applicable copyright and trademark laws.
        </p>
        <p>
          You retain ownership of the personal prayer notes and testimonies you
          write. By sharing a testimony or prayer request to a public or church
          group feed, you grant RevivalStep a limited, non-exclusive license to
          display it within the Service in accordance with your privacy
          settings.
        </p>
      </>
    ),
  },
  {
    id: "pilot-availability",
    title: "Early Pilot & Service Changes",
    content: (
      <p>
        RevivalStep is currently onboarding pilot churches and prayer networks.
        Features, metrics, and availability may evolve as we gather feedback. We
        may update, pause, or discontinue parts of the Service with reasonable
        notice where practical.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Disclaimers & Limitation of Liability",
    content: (
      <>
        <p>
          The Service is provided on an &ldquo;as is&rdquo; and &ldquo;as
          available&rdquo; basis without warranties of any kind, express or
          implied, including uninterrupted availability or GPS accuracy.
        </p>
        <p>
          To the fullest extent permitted by law, RevivalStep and its team will
          not be liable for any indirect, incidental, special, consequential, or
          punitive damages arising from your use of the Service.
        </p>
      </>
    ),
  },
  {
    id: "changes-contact",
    title: "Updates & Contact",
    content: (
      <p>
        We may revise these Terms from time to time and will update the
        &ldquo;Last updated&rdquo; date above when changes take effect. For
        questions about these Terms, please reach out through our official
        website channels or waitlist communication.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal"
      title="Terms and Conditions"
      description="Clear guidelines for using RevivalStep’s website, early-pilot waitlist, and prayer-walk community features."
      lastUpdated="December 19, 2026"
      activePath="/terms"
      sections={TERMS_SECTIONS}
    />
  );
}
