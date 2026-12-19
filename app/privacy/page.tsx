import type { Metadata } from "next";
import {
  LegalPageLayout,
  type LegalSection,
} from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Privacy Policy — RevivalStep",
  description:
    "How RevivalStep protects your private prayer routes, personal notes, location data, and newsletter email.",
};

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: "overview",
    title: "Our Privacy Commitment",
    content: (
      <p>
        RevivalStep is built around privacy by design. Your personal prayer
        walks, exact GPS routes, and private prayer notes belong to you. This
        Privacy Policy explains what information we collect, how we use it, and
        the controls you have.
      </p>
    ),
  },
  {
    id: "information-collected",
    title: "Information We Collect",
    content: (
      <>
        <p>Depending on how you interact with RevivalStep, we may collect:</p>
        <ul className="list-disc space-y-1.5 pl-5 text-zinc-300">
          <li>
            <strong className="text-white">Waitlist &amp; Newsletter Email:</strong>{" "}
            When you subscribe on our website, we store your email address and
            the form source (hero, CTA, or footer) in our secured Supabase
            database so we can send launch and church-pilot updates.
          </li>
          <li>
            <strong className="text-white">App Account Details:</strong> Name,
            email, and optional church, city, or country group affiliation when
            you create an account in the app.
          </li>
          <li>
            <strong className="text-white">Prayer Walk Activity:</strong>{" "}
            Distance, duration, step counts, and coverage map data recorded
            during active prayer walks you choose to start.
          </li>
          <li>
            <strong className="text-white">Shared Content:</strong> Testimonies
            or prayer requests you explicitly submit to a church or community
            group.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "private-routes",
    title: "Private Routes vs. Combined Totals",
    content: (
      <>
        <p>
          <strong className="text-white">
            We never publish your exact home address, live location, or
            individual street-by-street routes to other users.
          </strong>
        </p>
        <p>
          Public and group pages only celebrate combined, aggregated
          participation—such as total distance walked or total active walks
          across a church, city, or country—without exposing personal route
          histories or private prayer notes.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How We Use Your Data",
    content: (
      <ul className="list-disc space-y-1.5 pl-5 text-zinc-300">
        <li>
          Deliver your personal street coverage map, walk history, and daily
          Scripture/prayer topics.
        </li>
        <li>
          Send early-pilot invitations and product updates to subscribers who
          opted in via our waitlist or newsletter.
        </li>
        <li>
          Moderate shared prayer requests and testimonies to keep community
          spaces safe.
        </li>
        <li>
          Diagnose technical issues, prevent abuse, and improve app reliability.
        </li>
      </ul>
    ),
  },
  {
    id: "storage-security",
    title: "Data Storage & Security",
    content: (
      <p>
        Waitlist and newsletter emails are stored in Supabase with Row-Level
        Security (RLS) enabled so public clients cannot query, list, or read
        other subscribers&apos; email addresses. We use encrypted HTTPS
        transport and industry-standard access controls, though no online
        system can guarantee absolute security.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your Rights & Choices",
    content: (
      <>
        <p>You can at any time:</p>
        <ul className="list-disc space-y-1.5 pl-5 text-zinc-300">
          <li>
            Unsubscribe from newsletter or waitlist emails using the unsubscribe
            link in any email or by contacting us.
          </li>
          <li>
            Revoke location permissions in your device settings (note that
            route coverage tracking requires location access while walking).
          </li>
          <li>
            Request access to, correction of, or permanent deletion of your
            account and stored data.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "no-selling",
    title: "No Selling of Personal Data",
    content: (
      <p>
        RevivalStep does not sell, rent, or trade your personal information or
        prayer walk data to third-party advertisers or data brokers. We only
        share data with essential infrastructure providers (such as hosting and
        database services) strictly needed to operate the Service.
      </p>
    ),
  },
  {
    id: "policy-updates",
    title: "Updates to This Policy",
    content: (
      <p>
        We may update this Privacy Policy as RevivalStep grows from early pilot
        to full release. Material changes will be reflected by updating the
        &ldquo;Last updated&rdquo; date at the top of this page and, where
        appropriate, notifying subscribers by email or in-app notice.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal"
      title="Privacy Policy"
      description="How RevivalStep safeguards your private prayer routes, personal notes, and newsletter email address."
      lastUpdated="December 19, 2026"
      activePath="/privacy"
      sections={PRIVACY_SECTIONS}
    />
  );
}
