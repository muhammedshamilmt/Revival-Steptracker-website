import type { Metadata } from "next";
import {
  LegalPageLayout,
  type LegalSection,
} from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Return & Refund Policy — RevivalStep",
  description:
    "Return, cancellation, and refund terms for RevivalStep app subscriptions, church pilot plans, and digital offerings.",
};

const RETURN_SECTIONS: LegalSection[] = [
  {
    id: "scope",
    title: "Scope of This Policy",
    content: (
      <p>
        This Return &amp; Refund Policy applies to any paid plans, optional
        church or ministry group sponsorships, and digital purchases offered
        through RevivalStep. Core personal prayer-walk tracking and early
        church-pilot access are available without upfront payment unless
        explicitly stated at checkout.
      </p>
    ),
  },
  {
    id: "app-store-billing",
    title: "Apple App Store & Google Play Purchases",
    content: (
      <>
        <p>
          If you subscribe or make an in-app purchase through the Apple App
          Store or Google Play Store, your payment is processed directly by
          Apple or Google:
        </p>
        <ul className="list-disc space-y-1.5 pl-5 text-zinc-300">
          <li>
            <strong className="text-white">Apple App Store:</strong> Refunds and
            cancellations are governed by Apple&apos;s Media Services Terms and
            must be requested through{" "}
            <span className="text-blue-300">reportaproblem.apple.com</span>.
          </li>
          <li>
            <strong className="text-white">Google Play Store:</strong> Refunds
            and subscription cancellations are managed through your Google Play
            account order history under Google Play&apos;s refund policies.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "direct-web-plans",
    title: "Direct Web & Church Pilot Plans",
    content: (
      <>
        <p>
          For any direct web subscription or church organization plan billed
          directly by RevivalStep:
        </p>
        <ul className="list-disc space-y-1.5 pl-5 text-zinc-300">
          <li>
            <strong className="text-white">14-Day Satisfaction Window:</strong>{" "}
            You may request a full refund within 14 calendar days of your initial
            purchase if the plan does not meet your church or group&apos;s
            needs.
          </li>
          <li>
            <strong className="text-white">Cancel Anytime:</strong> You can
            cancel a recurring renewal before the next billing date to avoid
            future charges while retaining access through the end of the current
            billing cycle.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "non-refundable",
    title: "Exceptions & Non-Refundable Items",
    content: (
      <ul className="list-disc space-y-1.5 pl-5 text-zinc-300">
        <li>
          Requests submitted after the 14-day window for partial or unused
          months of a billing cycle (unless required by local consumer law).
        </li>
        <li>
          Accounts terminated due to violations of our Community Guidelines or
          Terms and Conditions.
        </li>
        <li>
          Voluntary ministry donations or gifts once disbursed, except in cases
          of duplicate or unauthorized charges.
        </li>
      </ul>
    ),
  },
  {
    id: "duplicate-charges",
    title: "Accidental or Duplicate Charges",
    content: (
      <p>
        If you notice an accidental duplicate charge or an unrecognized billing
        entry on a direct RevivalStep purchase, contact us as soon as possible
        with your transaction receipt and email address. Verified duplicate or
        erroneous charges are refunded in full.
      </p>
    ),
  },
  {
    id: "processing-time",
    title: "How Refunds Are Processed",
    content: (
      <p>
        Approved direct refunds are issued back to your original payment method.
        Depending on your bank or card issuer, funds typically appear within 5
        to 10 business days after approval.
      </p>
    ),
  },
];

export default function ReturnPolicyPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal"
      title="Return & Refund Policy"
      description="Transparent cancellation, billing, and refund terms for RevivalStep digital plans and church subscriptions."
      lastUpdated="December 19, 2026"
      activePath="/return-policy"
      sections={RETURN_SECTIONS}
    />
  );
}
