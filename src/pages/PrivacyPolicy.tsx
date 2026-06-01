import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Seo from '@/components/Seo';
import VoidLogo from '@/components/VoidLogo';
import Footer from '@/components/Footer';

const PrivacyPolicy = () => {
  return (
    <>
      <Seo title="Privacy Policy | Élanor Caelure" description="How Élanor Caelure collects, uses, and protects your data." path="/privacy-policy" />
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

        <div className="glass-card p-6 sm:p-8 space-y-8 animate-fade-in">
          <div className="text-center border-b border-border/30 pb-6">
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-foreground mb-2">Privacy Policy</h1>
            <p className="text-muted-foreground">Élanor Caelure</p>
            <p className="text-sm text-muted-foreground/60">Effective Date: March 8, 2026 · Last Updated: March 8, 2026</p>
          </div>

          <p className="text-muted-foreground leading-relaxed">
            Thank you for using Élanor Caelure. We take your privacy seriously. This Privacy Policy describes in detail how Élanor Caelure ("Élanor Caelure", "we", "our", or "us") collects, uses, stores, shares, and protects your personal information when you access or use our link-in-bio platform and related services (collectively, the "Service").
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Please read this policy carefully. By creating an account or using Élanor Caelure, you acknowledge that you have read and understood this Privacy Policy. If you do not agree, please discontinue use of the Service.
          </p>

          {/* 1. About Élanor Caelure */}
          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-foreground">1. About Élanor Caelure</h2>
            <p className="text-muted-foreground leading-relaxed">
              Élanor Caelure is a link-in-bio platform that allows users to consolidate their online presence by combining multiple links — social profiles, websites, content, and more — into a single shareable page. Élanor Caelure is available in three subscription tiers: Free, Premium, and Premium Plus. Each tier offers different levels of features, customization, and analytics.
            </p>
          </section>

          {/* 2. Information We Collect */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">2. Information We Collect</h2>
            <p className="text-muted-foreground">We collect information in the following ways:</p>

            <div className="space-y-3">
              <h3 className="text-lg font-medium text-foreground/90">2.1 Information You Provide to Us</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
                <li><strong>Account Information:</strong> When you register, we collect your email address, username, and password. Premium and Premium Plus users may also provide a display name and profile picture.</li>
                <li><strong>Profile Content:</strong> Links, descriptions, profile bio text, images, and other content you add to your Élanor Caelure page.</li>
                <li><strong>Subscription & Billing Information:</strong> When upgrading to a paid tier, you provide billing details. Payment processing is handled entirely by Stripe — we do not store payment card information on our servers.</li>
                <li><strong>Support Communications:</strong> If you contact us for support, we retain records of that correspondence.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-medium text-foreground/90">2.2 Information Collected Automatically</h3>
              <p className="text-muted-foreground">When you use the Service, we automatically collect certain technical and usage data:</p>
              <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
                <li><strong>Log Data:</strong> IP address, browser type and version, operating system, referring URLs, and timestamps of requests.</li>
                <li><strong>Device Information:</strong> Device type, screen resolution, and hardware identifiers.</li>
                <li><strong>Usage Data:</strong> Pages visited, features interacted with, session duration, click-through data on your Élanor Caelure page, and link click counts.</li>
                <li><strong>Analytics Data:</strong> Aggregated and anonymized behavioral data collected via analytics tools (see Section 5 — Third-Party Services).</li>
                <li><strong>Cookies and Tracking Technologies:</strong> Session cookies, persistent cookies, and similar technologies. See Section 6 for full details.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-medium text-foreground/90">2.3 Information from Third Parties</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
                <li>If you connect third-party accounts (e.g. social media platforms) to Élanor Caelure, we may receive limited profile data from those services as permitted by their own privacy policies.</li>
                <li>We may receive fraud and security signals from payment processors and identity verification partners.</li>
              </ul>
            </div>
          </section>

          {/* 3. How We Use Your Information */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">3. How We Use Your Information</h2>

            <div className="space-y-3">
              <h3 className="text-lg font-medium text-foreground/90">3.1 Providing and Operating the Service</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
                <li>Creating and authenticating your account</li>
                <li>Displaying and hosting your Élanor Caelure page</li>
                <li>Processing subscription upgrades, downgrades, and renewals</li>
                <li>Enforcing tier-based feature access (Free, Premium, Premium Plus)</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-medium text-foreground/90">3.2 Improving and Personalizing the Service</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
                <li>Analyzing how users interact with the platform to improve features and performance</li>
                <li>Diagnosing and resolving technical bugs and issues</li>
                <li>Conducting internal research and development</li>
                <li>Personalizing dashboard recommendations based on usage patterns</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-medium text-foreground/90">3.3 Communication</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
                <li>Sending transactional emails such as account confirmations, password resets, and billing receipts</li>
                <li>Notifying you of important changes to the Service, features, or this Privacy Policy</li>
                <li>Responding to support requests and inquiries</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed">
                We do not send unsolicited marketing emails. Any promotional communication will only be sent with your explicit consent and will include an unsubscribe option.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-medium text-foreground/90">3.4 Safety, Security, and Legal Compliance</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
                <li>Detecting, preventing, and investigating fraud, abuse, and unauthorized access</li>
                <li>Enforcing our Terms of Service</li>
                <li>Complying with applicable laws, regulations, and legal obligations</li>
                <li>Responding to lawful requests from government or law enforcement authorities</li>
              </ul>
            </div>
          </section>

          {/* 4. Legal Basis */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">4. Legal Basis for Processing (Global Users)</h2>
            <p className="text-muted-foreground leading-relaxed">
              Élanor Caelure serves users globally. Depending on your jurisdiction, we process your personal data under one or more of the following legal bases:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li><strong>Contractual Necessity:</strong> Processing required to provide the Service you signed up for (e.g. account creation, hosting your page).</li>
              <li><strong>Legitimate Interests:</strong> Processing necessary for our legitimate business interests, such as security monitoring, fraud prevention, and service improvement, where these interests are not overridden by your rights.</li>
              <li><strong>Legal Obligation:</strong> Processing required to comply with applicable laws and regulations.</li>
              <li><strong>Consent:</strong> Processing based on your explicit consent, such as analytics cookies or marketing communications. You may withdraw consent at any time.</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              Users in the European Economic Area (EEA) and United Kingdom have additional rights under the GDPR. Users in California (USA) have additional rights under the CCPA. See Section 9 for details.
            </p>
          </section>

          {/* 5. Third-Party Services */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">5. Third-Party Services & Data Sharing</h2>

            <div className="space-y-3">
              <h3 className="text-lg font-medium text-foreground/90">5.1 Our Policy on Selling Data</h3>
              <p className="text-muted-foreground leading-relaxed">
                We do not sell, rent, trade, or otherwise transfer your personal data to third parties for their own marketing or advertising purposes. Full stop.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-medium text-foreground/90">5.2 Service Providers We Work With</h3>
              <p className="text-muted-foreground">We share data with the following categories of trusted third-party service providers solely to operate the Service:</p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>
                  <strong>Stripe (Payment Processing)</strong> — Purpose: Processing subscription payments for Premium and Premium Plus tiers. Data shared: Transaction details, billing email. Card data goes directly to Stripe and is never seen or stored by Élanor Caelure.
                </li>
                <li>
                  <strong>Cloud Hosting Providers (e.g. AWS, Vercel)</strong> — Purpose: Hosting the Élanor Caelure application, storing user data and profile content. These providers are contractually bound to process data only on our instructions and maintain appropriate security standards.
                </li>
                <li>
                  <strong>Analytics Provider (e.g. Google Analytics or equivalent)</strong> — Purpose: Understanding aggregate usage patterns, traffic sources, and feature adoption. Data shared: Anonymized/pseudonymized usage data. You may opt out via our cookie settings or browser-level opt-out tools.
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-medium text-foreground/90">5.3 Disclosures Required by Law</h3>
              <p className="text-muted-foreground leading-relaxed">We may disclose your personal data if we believe in good faith that such disclosure is necessary to:</p>
              <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
                <li>Comply with a legal obligation, court order, or government request</li>
                <li>Enforce our Terms of Service or protect the rights, property, or safety of Élanor Caelure, our users, or the public</li>
                <li>Prevent or investigate potential fraud, security threats, or illegal activity</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed">
                Where legally permitted, we will attempt to notify you before disclosing your data in response to such requests.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-medium text-foreground/90">5.4 Business Transfers</h3>
              <p className="text-muted-foreground leading-relaxed">
                In the event of a merger, acquisition, asset sale, or bankruptcy, your data may be transferred to the successor entity. We will provide notice via email or a prominent notice on our website prior to any such transfer, and you will have the opportunity to delete your account.
              </p>
            </div>
          </section>

          {/* 6. Cookies */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">6. Cookies & Tracking Technologies</h2>

            <div className="space-y-3">
              <h3 className="text-lg font-medium text-foreground/90">6.1 What We Use Cookies For</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
                <li><strong>Essential Cookies:</strong> Required for the platform to function (authentication sessions, security tokens). These cannot be disabled.</li>
                <li><strong>Functional Cookies:</strong> Remember your preferences such as language settings and display options.</li>
                <li><strong>Analytics Cookies:</strong> Help us understand how users navigate Élanor Caelure so we can improve the experience (see Section 5.2).</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-medium text-foreground/90">6.2 Managing Cookies</h3>
              <p className="text-muted-foreground">You can control non-essential cookies through:</p>
              <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
                <li>Our cookie preference banner shown on first visit</li>
                <li>Your browser settings — most browsers allow you to block or delete cookies</li>
                <li>Opting out of Google Analytics via tools.google.com/dlpage/gaoptout</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed">
                Disabling essential cookies will prevent you from logging in and using core features of Élanor Caelure.
              </p>
            </div>
          </section>

          {/* 7. Data Retention */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">7. Data Retention</h2>
            <p className="text-muted-foreground leading-relaxed">
              We retain your personal data for as long as your account is active or as needed to provide the Service. Specific retention periods are as follows:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li><strong>Account data</strong> (email, username, profile): Retained for the lifetime of your account. Deleted within 30 days of account deletion request.</li>
              <li><strong>Usage and analytics data:</strong> Retained for up to 24 months in identifiable form, then aggregated or deleted.</li>
              <li><strong>Billing and transaction records:</strong> Retained for up to 7 years as required by financial regulations.</li>
              <li><strong>Support communications:</strong> Retained for up to 2 years after resolution.</li>
              <li><strong>Server logs:</strong> Retained for up to 90 days for security and debugging purposes.</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              After the applicable retention period, data is securely deleted or anonymized. You may request earlier deletion as described in Section 9.
            </p>
          </section>

          {/* 8. Data Security */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">8. Data Security</h2>
            <p className="text-muted-foreground leading-relaxed">
              We implement industry-standard technical and organizational security measures to protect your personal data, including:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>Encryption in transit using TLS (HTTPS) for all data exchanged between your browser and our servers</li>
              <li>Encryption at rest for sensitive stored data</li>
              <li>Access controls that limit data access to authorized personnel only, on a need-to-know basis</li>
              <li>Regular security assessments and vulnerability monitoring</li>
              <li>Incident response procedures in the event of a suspected data breach</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              In the event of a data breach that is likely to affect your rights and freedoms, we will notify affected users and relevant authorities within 72 hours of becoming aware, as required by applicable law.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              No method of transmission over the internet or electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your data, we cannot guarantee absolute security.
            </p>
          </section>

          {/* 9. Your Rights */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">9. Your Rights & Choices</h2>
            <p className="text-muted-foreground">Depending on your location, you may have some or all of the following rights regarding your personal data:</p>

            <div className="space-y-3">
              <h3 className="text-lg font-medium text-foreground/90">9.1 Rights Available to All Users</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
                <li><strong>Access:</strong> Request a copy of the personal data we hold about you.</li>
                <li><strong>Correction:</strong> Request that inaccurate or incomplete data be corrected.</li>
                <li><strong>Deletion:</strong> Request deletion of your account and personal data (subject to legal retention obligations).</li>
                <li><strong>Data Portability:</strong> Request your data in a commonly used, machine-readable format.</li>
                <li><strong>Opt-out of Analytics:</strong> Disable non-essential cookies via our cookie settings.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-medium text-foreground/90">9.2 Additional Rights for EEA / UK Users (GDPR)</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
                <li><strong>Right to Restrict Processing:</strong> Request that we limit how we process your data in certain circumstances.</li>
                <li><strong>Right to Object:</strong> Object to processing based on legitimate interests, including profiling.</li>
                <li><strong>Right to Withdraw Consent:</strong> Where processing is based on consent, you may withdraw it at any time without affecting prior processing.</li>
                <li><strong>Right to Lodge a Complaint:</strong> You have the right to lodge a complaint with your local data protection authority.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-medium text-foreground/90">9.3 Additional Rights for California Users (CCPA)</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
                <li><strong>Right to Know:</strong> Know what categories of personal information we collect, use, disclose, and sell (we do not sell data).</li>
                <li><strong>Right to Delete:</strong> Request deletion of personal information we have collected from you.</li>
                <li><strong>Right to Non-Discrimination:</strong> We will not discriminate against you for exercising your CCPA rights.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-medium text-foreground/90">9.4 How to Exercise Your Rights</h3>
              <p className="text-muted-foreground leading-relaxed">
                Submit a request to:{' '}
                <a href="mailto:voidlinks.help@gmail.com" className="text-primary hover:underline">voidlinks.help@gmail.com</a>{' '}
                with the subject line "Privacy Request". We will verify your identity and respond within 30 days. There is no fee for making a request.
              </p>
            </div>
          </section>

          {/* 10. Children's Privacy */}
          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-foreground">10. Children's Privacy</h2>
            <p className="text-muted-foreground leading-relaxed">
              Élanor Caelure is intended for users aged 13 and older. We do not knowingly collect personal information from children under the age of 13. If you are a parent or guardian and believe your child has provided personal data to Élanor Caelure, please contact us immediately at{' '}
              <a href="mailto:voidlinks.help@gmail.com" className="text-primary hover:underline">voidlinks.help@gmail.com</a>{' '}
              and we will take steps to delete the information promptly.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              In jurisdictions where the age of digital consent is higher than 13 (e.g. 16 in parts of Europe), we apply the higher applicable age threshold.
            </p>
          </section>

          {/* 11. International Data Transfers */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">11. International Data Transfers</h2>
            <p className="text-muted-foreground leading-relaxed">
              Élanor Caelure operates globally. Your data may be transferred to and processed in countries outside your country of residence, including countries that may have different data protection laws than your own (such as the United States).
            </p>
            <p className="text-muted-foreground">When we transfer data internationally, we ensure appropriate safeguards are in place, such as:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>Standard Contractual Clauses (SCCs) approved by the European Commission for transfers from the EEA</li>
              <li>Data processing agreements with all third-party service providers</li>
              <li>Use of service providers that participate in recognized data protection frameworks</li>
            </ul>
          </section>

          {/* 12. Links to Third-Party Sites */}
          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-foreground">12. Links to Third-Party Sites</h2>
            <p className="text-muted-foreground leading-relaxed">
              Your Élanor Caelure page may contain links to external websites or platforms that you have added. This Privacy Policy applies solely to data processed by Élanor Caelure. We are not responsible for the privacy practices of third-party websites you link to or visit. We encourage you to review the privacy policies of any external sites.
            </p>
          </section>

          {/* 13. Changes */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">13. Changes to This Privacy Policy</h2>
            <p className="text-muted-foreground leading-relaxed">
              We may update this Privacy Policy periodically to reflect changes in our practices, legal requirements, or platform features. When we make material changes, we will:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>Update the "Last Updated" and "Effective Date" at the top of this document</li>
              <li>Notify registered users via email at the address associated with their account</li>
              <li>Post a prominent notice on the Élanor Caelure dashboard for a reasonable period</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              Your continued use of Élanor Caelure after the effective date of any changes constitutes your acceptance of the revised policy. If you do not agree to the updated policy, you may delete your account before the changes take effect.
            </p>
          </section>

          {/* 14. Contact */}
          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-foreground">14. Contact Us</h2>
            <p className="text-muted-foreground leading-relaxed">
              If you have any questions, concerns, or requests regarding this Privacy Policy or the way we handle your data, please contact us:
            </p>
            <p className="text-muted-foreground">
              Email:{' '}
              <a href="mailto:voidlinks.help@gmail.com" className="text-primary hover:underline">voidlinks.help@gmail.com</a>
            </p>
            <p className="text-muted-foreground">Subject line for privacy requests: "Privacy Request"</p>
            <p className="text-muted-foreground">Response time: We aim to respond to all inquiries within 5 business days.</p>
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

export default PrivacyPolicy;
