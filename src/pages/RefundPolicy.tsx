import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Seo from '@/components/Seo';
import VoidLogo from '@/components/VoidLogo';
import Footer from '@/components/Footer';

const RefundPolicy = () => {
  return (
    <>
      <Seo title="Refund Policy | Élanor Caelure" description="Refund terms for Élanor Caelure subscriptions and purchases." path="/refund-policy" />
    <div className="min-h-screen flex flex-col void-pattern">
      <header className="relative z-10 p-4">
        <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </header>

      <main className="relative z-10 flex-1 px-4 py-8 max-w-3xl mx-auto w-full">
        <div className="flex justify-center mb-8">
          <VoidLogo />
        </div>

        <div className="glass-card p-8 space-y-8 animate-fade-in">
          <div className="text-center border-b border-border/30 pb-6">
            <h1 className="text-3xl font-display font-bold text-foreground mb-2">Refund Policy</h1>
            <p className="text-muted-foreground">Élanor Caelure</p>
            <p className="text-sm text-muted-foreground/60">Effective Date: March 8, 2026</p>
            <p className="text-sm text-muted-foreground/60">Last Updated: March 8, 2026</p>
          </div>

          <p className="text-muted-foreground leading-relaxed">
            This Refund Policy outlines the terms under which Élanor Caelure ("Élanor Caelure", "we", "our", "us") may issue refunds for subscription payments made on the Élanor Caelure platform. Please read this policy carefully before subscribing.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Élanor Caelure offers subscription-based digital services. When you subscribe to a paid plan (Premium or Premium Plus), you gain immediate access to premium platform features. Because access to these digital features is granted instantly upon payment, our refund policy reflects the nature of digital goods and services.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            This Refund Policy is incorporated into and forms part of our <Link to="/terms-of-service" className="text-primary hover:underline">Terms of Service</Link>. By subscribing to any paid plan, you acknowledge that you have read and agree to this policy.
          </p>

          {/* 1. Subscription Plans & Billing */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">1. Subscription Plans & Billing</h2>
            <p className="text-muted-foreground">Élanor Caelure offers the following paid subscription tiers:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li><strong className="text-foreground">Premium:</strong> Billed monthly or annually. Provides access to advanced customization, additional link slots, and basic analytics.</li>
              <li><strong className="text-foreground">Premium Plus:</strong> Billed monthly or annually. Provides full feature access including priority support, advanced analytics, and all future Premium Plus features.</li>
            </ul>
            <p className="text-muted-foreground">
              All subscriptions renew automatically at the end of each billing cycle (monthly or annually) until cancelled. You will receive advance notice before annual renewals. All payments are processed securely through Stripe.
            </p>
            <p className="text-muted-foreground">
              By subscribing, you authorize Élanor Caelure to charge your payment method on a recurring basis. It is your responsibility to cancel before the next renewal if you do not wish to be charged.
            </p>
          </section>

          {/* 2. General No-Refund Policy */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">2. General No-Refund Policy</h2>
            <p className="text-muted-foreground">
              Due to the nature of digital subscription services — where access to premium features is granted immediately upon payment — Élanor Caelure does not issue refunds for:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>Partially used subscription periods (monthly or annual)</li>
              <li>Subscription periods where the Service was used and features were accessed</li>
              <li>Forgotten renewals where no cancellation was submitted prior to the renewal date</li>
              <li>Dissatisfaction with features, design, or platform direction where the Service functioned as described</li>
              <li>Promotional, discounted, or introductory pricing plans</li>
              <li>Downgrades from Premium Plus to Premium or Free tier mid-cycle</li>
            </ul>
            <p className="text-muted-foreground">
              Subscribing to a plan and immediately requesting a refund while continuing to use the service is considered abuse of this policy and will be denied. Élanor Caelure reserves the right to suspend accounts engaging in repeated refund abuse.
            </p>
          </section>

          {/* 3. Eligible Refund Cases */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">3. Eligible Refund Cases</h2>
            <p className="text-muted-foreground">
              Notwithstanding the general no-refund policy above, Élanor Caelure may consider refund requests in the following specific circumstances:
            </p>

            <h3 className="text-lg font-medium text-foreground">3.1 Billing Errors</h3>
            <p className="text-muted-foreground">You may be eligible for a full or partial refund if:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>You were charged an incorrect amount due to a billing system error on our end</li>
              <li>You were charged twice for the same subscription period (duplicate charge)</li>
              <li>A promotional or discounted price was not correctly applied at checkout despite valid eligibility</li>
            </ul>
            <p className="text-muted-foreground">
              Billing errors must be reported within 14 days of the charge date. Requests submitted beyond this window may not be eligible for review.
            </p>

            <h3 className="text-lg font-medium text-foreground">3.2 Service Unavailability</h3>
            <p className="text-muted-foreground">You may be eligible for a pro-rated credit or partial refund if:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>Core premium features of your paid plan were verifiably inaccessible for an extended and uninterrupted period (defined as 72 consecutive hours or more) due to a confirmed issue on Élanor Caelure' end</li>
              <li>The outage or unavailability was not caused by third-party infrastructure providers, scheduled maintenance, or factors outside Élanor Caelure' control</li>
            </ul>
            <p className="text-muted-foreground">
              In such cases, Élanor Caelure will first attempt to provide service credit toward your next billing cycle. A monetary refund will be considered only if a credit is not acceptable and the outage materially impacted your use of the Service.
            </p>

            <h3 className="text-lg font-medium text-foreground">3.3 Annual Plan — Early Cancellation Window</h3>
            <p className="text-muted-foreground">
              For annual subscriptions only, refund requests submitted within 7 days of the initial purchase date (not renewal) may be reviewed at Élanor Caelure' sole discretion, provided that:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>The request is your first refund request on that account</li>
              <li>Premium features were not substantially used during that 7-day period</li>
              <li>The request is submitted in good faith and not as part of a pattern of subscribe-and-refund behavior</li>
            </ul>
            <p className="text-muted-foreground">
              This 7-day review window applies to first-time annual purchases only. Annual subscription renewals are non-refundable once processed.
            </p>

            <h3 className="text-lg font-medium text-foreground">3.4 Unauthorized Charges</h3>
            <p className="text-muted-foreground">
              If you believe a charge was made to your payment method without your authorization, please contact us immediately at <a href="mailto:voidlinks.help@gmail.com" className="text-primary hover:underline">voidlinks.help@gmail.com</a>. We will investigate and, where confirmed, process a full refund. You should also contact your bank or card issuer to report unauthorized activity.
            </p>
          </section>

          {/* 4. Non-Refundable Circumstances */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">4. Non-Refundable Circumstances</h2>
            <p className="text-muted-foreground">For clarity, the following are explicitly non-refundable under all circumstances:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>Monthly subscription fees, regardless of usage or cancellation timing</li>
              <li>Annual subscription renewals that have already been processed</li>
              <li>Any subscription period during which the account was suspended or terminated for violation of our Terms of Service or Acceptable Use Policy</li>
              <li>Charges resulting from failure to cancel before a scheduled renewal, where renewal reminders were sent</li>
              <li>Subscription fees paid during a free trial conversion where the trial terms were clearly communicated</li>
              <li>Fees associated with plan upgrades (e.g. Free to Premium, Premium to Premium Plus) where the upgraded features were accessed</li>
            </ul>
          </section>

          {/* 5. How to Request a Refund */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">5. How to Request a Refund</h2>

            <h3 className="text-lg font-medium text-foreground">5.1 Submission</h3>
            <p className="text-muted-foreground">To request a refund, contact our support team at:</p>
            <ul className="list-none text-muted-foreground space-y-1 ml-4">
              <li>Email: <a href="mailto:voidlinks.help@gmail.com" className="text-primary hover:underline">voidlinks.help@gmail.com</a></li>
              <li>Subject line: "Refund Request — [Your Account Email]"</li>
            </ul>
            <p className="text-muted-foreground mt-2">Your refund request must include the following information:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>Your registered Élanor Caelure account email address</li>
              <li>The date and amount of the charge you are disputing</li>
              <li>Your subscription plan (Premium or Premium Plus) and billing cycle (monthly or annual)</li>
              <li>The specific reason for your refund request, referencing the applicable eligible case in Section 3</li>
              <li>Any supporting evidence where applicable (e.g. screenshots of billing errors, error messages, or feature unavailability)</li>
            </ul>

            <h3 className="text-lg font-medium text-foreground">5.2 Review Timeline</h3>
            <p className="text-muted-foreground">
              All refund requests are reviewed by our team. We aim to acknowledge your request within 2 business days and provide a final decision within 7 business days of receiving all required information. We may follow up to request additional details.
            </p>

            <h3 className="text-lg font-medium text-foreground">5.3 Refund Decision</h3>
            <p className="text-muted-foreground">
              Élanor Caelure reserves the right to approve, partially approve, or deny any refund request at its sole discretion based on the criteria outlined in this policy. Our decision will be communicated to you via email. Refund decisions are final.
            </p>
          </section>

          {/* 6. Refund Processing */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">6. Refund Processing</h2>
            <p className="text-muted-foreground">Approved refunds will be processed as follows:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>Refunds are returned to the original payment method used at the time of purchase (processed via Stripe).</li>
              <li>Processing time is typically 5 to 10 business days after approval, depending on your bank or card issuer.</li>
              <li>Élanor Caelure is not responsible for delays caused by your bank, card network, or Stripe's processing timelines.</li>
              <li>Refunds will be issued in the same currency as the original charge. Élanor Caelure is not responsible for exchange rate differences.</li>
            </ul>
            <p className="text-muted-foreground">
              If your original payment method is no longer valid (e.g. expired card or closed account), please inform us when submitting your request so we can discuss alternative arrangements.
            </p>
          </section>

          {/* 7. Cancellation Policy */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">7. Cancellation Policy</h2>

            <h3 className="text-lg font-medium text-foreground">7.1 How to Cancel</h3>
            <p className="text-muted-foreground">
              You may cancel your subscription at any time through your Élanor Caelure account settings or by contacting <a href="mailto:voidlinks.help@gmail.com" className="text-primary hover:underline">voidlinks.help@gmail.com</a>. Cancellation takes effect at the end of your current billing period — you will not be charged again after that date.
            </p>

            <h3 className="text-lg font-medium text-foreground">7.2 Access After Cancellation</h3>
            <p className="text-muted-foreground">Upon cancellation:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>Your paid features remain active and accessible until the end of the current billing cycle.</li>
              <li>At the end of the cycle, your account automatically downgrades to the Free tier.</li>
              <li>Your Élanor Caelure page and links remain intact on the Free tier; certain premium customizations may be hidden until you resubscribe.</li>
              <li>Cancellation does not delete your account or your page content.</li>
            </ul>

            <h3 className="text-lg font-medium text-foreground">7.3 Reactivation</h3>
            <p className="text-muted-foreground">
              You may resubscribe to a paid plan at any time. Resubscribing starts a new billing cycle from the reactivation date. Previous subscription history will not be credited or carried forward.
            </p>
          </section>

          {/* 8. Chargebacks & Disputes */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">8. Chargebacks & Disputes</h2>
            <p className="text-muted-foreground">
              If you initiate a chargeback or payment dispute with your bank or card issuer without first contacting Élanor Caelure to resolve the issue, we reserve the right to:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>Suspend or terminate your account pending resolution of the dispute</li>
              <li>Dispute the chargeback on our end with supporting transaction evidence</li>
              <li>Permanently ban the account from future subscriptions if the chargeback is found to be fraudulent or filed in bad faith</li>
            </ul>
            <p className="text-muted-foreground">
              We strongly encourage users to contact us directly at <a href="mailto:voidlinks.help@gmail.com" className="text-primary hover:underline">voidlinks.help@gmail.com</a> before initiating a chargeback. Most billing concerns can be resolved quickly and amicably without involving your bank.
            </p>
            <p className="text-muted-foreground">
              Filing a fraudulent chargeback or knowingly disputing a legitimate charge constitutes a violation of our Terms of Service and may result in permanent account termination and pursuit of any available legal remedies.
            </p>
          </section>

          {/* 9. Consumer Protection Rights */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">9. Consumer Protection Rights</h2>
            <p className="text-muted-foreground">
              Nothing in this Refund Policy is intended to limit or override any statutory rights you may have under the consumer protection laws of your jurisdiction. In particular:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>Residents of the European Union or United Kingdom may have additional rights under the EU Consumer Rights Directive or equivalent local legislation, including rights related to digital content and distance selling.</li>
              <li>Residents of Australia may have rights under the Australian Consumer Law (ACL) that cannot be excluded.</li>
              <li>Residents of other jurisdictions may have rights under applicable local consumer protection statutes.</li>
            </ul>
            <p className="text-muted-foreground">
              If applicable consumer protection law in your country provides broader refund rights than those described in this policy, those rights will apply to the extent required by law.
            </p>
          </section>

          {/* 10. Policy Updates */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">10. Policy Updates</h2>
            <p className="text-muted-foreground">
              Élanor Caelure may update this Refund Policy from time to time. Material changes will be communicated to subscribers via email and via a notice on the platform at least 14 days before taking effect. The revised policy will apply to subscriptions renewed or initiated after the effective date of the change.
            </p>
            <p className="text-muted-foreground">
              Your continued use of the Service after a policy update constitutes acceptance of the revised terms.
            </p>
          </section>

          {/* 11. Contact Us */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">11. Contact Us</h2>
            <p className="text-muted-foreground">
              For any questions, concerns, or requests related to this Refund Policy or your subscription billing, please reach out to us:
            </p>
            <ul className="list-none text-muted-foreground space-y-1 ml-4">
              <li>Email: <a href="mailto:voidlinks.help@gmail.com" className="text-primary hover:underline">voidlinks.help@gmail.com</a></li>
              <li>Subject line: "Refund Request — [Your Account Email]"</li>
              <li>Response time: We aim to acknowledge all inquiries within 2 business days.</li>
            </ul>
          </section>

          <div className="border-t border-border/30 pt-6 text-center">
            <p className="text-sm text-muted-foreground/60">
              © 2026 Élanor Caelure. All rights reserved. This document was last reviewed on March 8, 2026.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  </>
  );
};

export default RefundPolicy;
