import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Seo from '@/components/Seo';
import VoidLogo from '@/components/VoidLogo';
import Footer from '@/components/Footer';

const TermsOfService = () => {
  return (
    <>
      <Seo title="Terms of Service | Élanor Caelure" description="Terms governing your use of Élanor Caelure." path="/terms-of-service" />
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
            <h1 className="text-3xl font-display font-bold text-foreground mb-2">Terms of Service</h1>
            <p className="text-muted-foreground">Élanor Caelure</p>
            <p className="text-sm text-muted-foreground/60">Effective Date: March 8, 2026</p>
            <p className="text-sm text-muted-foreground/60">Last Updated: March 8, 2026</p>
          </div>

          <p className="text-muted-foreground leading-relaxed">
            Welcome to Élanor Caelure. These Terms of Service ("Terms", "Agreement") constitute a legally binding agreement between you ("User", "you", "your") and Élanor Caelure ("Élanor Caelure", "we", "our", "us") governing your access to and use of the Élanor Caelure platform, website, and related services (collectively, the "Service").
          </p>
          <p className="text-muted-foreground leading-relaxed">
            By registering an account, accessing, or using Élanor Caelure in any way, you confirm that you have read, understood, and agree to be bound by these Terms, as well as our{' '}
            <Link to="/privacy-policy" className="text-primary hover:underline">Privacy Policy</Link>, which is incorporated by reference. If you do not agree, you must immediately discontinue use of the Service.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            If you are entering into this Agreement on behalf of a business or legal entity, you represent that you have authority to bind that entity to these Terms.
          </p>

          {/* 1. Eligibility */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">1. Eligibility</h2>
            <p className="text-muted-foreground">To use Élanor Caelure, you must:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>Be at least 13 years of age. Users between the ages of 13 and 18 must have parental or legal guardian consent.</li>
              <li>Have the legal capacity to enter into a binding agreement under the laws of your jurisdiction.</li>
              <li>Not be prohibited from using the Service under applicable laws or regulations.</li>
              <li>Not have previously had an account terminated by Élanor Caelure for violations of these Terms.</li>
            </ul>
            <p className="text-muted-foreground">
              By using the Service, you represent and warrant that you meet all eligibility requirements. Élanor Caelure reserves the right to verify eligibility and refuse access to any person at its discretion.
            </p>
          </section>

          {/* 2. Description of Service */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">2. Description of Service</h2>
            <p className="text-muted-foreground">
              Élanor Caelure is a software-as-a-service (SaaS) link-in-bio platform that enables users to create a single, customizable page consolidating multiple links — such as social media profiles, websites, portfolios, and content — into one shareable URL.
            </p>
            <p className="text-muted-foreground">The Service is offered across three subscription tiers:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li><strong className="text-foreground">Free:</strong> Access to core link-in-bio functionality with standard features and Élanor Caelure branding.</li>
              <li><strong className="text-foreground">Premium:</strong> Expanded features including advanced customization, additional link slots, and basic analytics.</li>
              <li><strong className="text-foreground">Premium Plus:</strong> Full feature access including priority support, advanced analytics, custom domains (if applicable), and all future Premium Plus features as they are released.</li>
            </ul>
            <p className="text-muted-foreground">
              Élanor Caelure reserves the right to modify, expand, or discontinue features at any tier at any time, subject to the notice requirements described in Section 14.
            </p>
          </section>

          {/* 3. Account Registration & Security */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">3. Account Registration & Security</h2>

            <h3 className="text-lg font-medium text-foreground">3.1 Registration</h3>
            <p className="text-muted-foreground">To access most features of Élanor Caelure, you must register for an account. When registering, you agree to:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>Provide accurate, current, and complete information during registration and keep it updated.</li>
              <li>Use your real identity or a clearly designated business identity; impersonation of other individuals or entities is prohibited.</li>
              <li>Register only one personal account unless explicitly authorized otherwise.</li>
            </ul>

            <h3 className="text-lg font-medium text-foreground">3.2 Account Security</h3>
            <p className="text-muted-foreground">You are solely responsible for maintaining the confidentiality of your account credentials and for all activity that occurs under your account. You agree to:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>Use a strong, unique password and not share it with any third party.</li>
              <li>Immediately notify Élanor Caelure at <a href="mailto:voidlinks.help@gmail.com" className="text-primary hover:underline">voidlinks.help@gmail.com</a> of any unauthorized access or suspected security breach.</li>
              <li>Log out of your account after each session when using shared or public devices.</li>
            </ul>
            <p className="text-muted-foreground">
              Élanor Caelure will never ask for your password via email, social media, or any channel outside the authenticated platform interface.
            </p>

            <h3 className="text-lg font-medium text-foreground">3.3 Account Integrity</h3>
            <p className="text-muted-foreground">Élanor Caelure reserves the right to suspend or terminate accounts that:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>Are found to have been registered with false information</li>
              <li>Appear to be duplicate, automated, or bot-operated accounts</li>
              <li>Show signs of unauthorized access or compromise</li>
            </ul>
          </section>

          {/* 4. Subscriptions & Payments */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">4. Subscriptions & Payments</h2>

            <h3 className="text-lg font-medium text-foreground">4.1 Subscription Plans</h3>
            <p className="text-muted-foreground">
              Élanor Caelure offers a free tier and paid subscription tiers (Premium and Premium Plus). Paid subscriptions provide access to additional features as described on our pricing page. Feature availability by tier is subject to change with prior notice as described in Section 14.
            </p>

            <h3 className="text-lg font-medium text-foreground">4.2 Billing & Recurring Charges</h3>
            <p className="text-muted-foreground">
              Paid subscriptions are billed on a recurring basis — either monthly or annually, depending on the plan you select at checkout. By subscribing to a paid plan, you authorize Élanor Caelure to charge your designated payment method automatically at the start of each billing cycle until you cancel.
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>Monthly plans renew every 30 days from the subscription start date.</li>
              <li>Annual plans renew every 12 months from the subscription start date.</li>
              <li>You will receive a billing reminder before each renewal for annual plans.</li>
            </ul>

            <h3 className="text-lg font-medium text-foreground">4.3 Payment Processing</h3>
            <p className="text-muted-foreground">
              All payments are securely processed by Stripe, our third-party payment processor. Élanor Caelure does not store or have access to your full payment card details. By providing payment information, you also agree to Stripe's terms of service (stripe.com/terms). Élanor Caelure is not responsible for errors or failures caused by Stripe's systems.
            </p>

            <h3 className="text-lg font-medium text-foreground">4.4 Pricing Changes</h3>
            <p className="text-muted-foreground">
              Élanor Caelure reserves the right to change subscription pricing at any time. Price changes will be communicated to existing subscribers at least 14 days in advance via email. Continued use of the Service after a price change takes effect constitutes acceptance of the new pricing. If you do not agree to the new pricing, you may cancel your subscription before the next billing cycle.
            </p>

            <h3 className="text-lg font-medium text-foreground">4.5 Taxes</h3>
            <p className="text-muted-foreground">
              Subscription prices listed do not include taxes unless stated. You are responsible for any applicable sales tax, VAT, GST, or other tax obligations imposed by your local jurisdiction on your subscription.
            </p>
          </section>

          {/* 5. Cancellations & Refunds */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">5. Cancellations & Refunds</h2>

            <h3 className="text-lg font-medium text-foreground">5.1 Cancellation</h3>
            <p className="text-muted-foreground">
              You may cancel your paid subscription at any time through your account settings or by contacting support at <a href="mailto:voidlinks.help@gmail.com" className="text-primary hover:underline">voidlinks.help@gmail.com</a>. Upon cancellation:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>Your subscription will remain active and you will retain access to paid features until the end of your current billing period.</li>
              <li>Your account will automatically downgrade to the Free tier at the end of the billing period.</li>
              <li>No further charges will be made after the current billing period ends.</li>
              <li>Cancelling your subscription does not delete your account or Élanor Caelure page.</li>
            </ul>

            <h3 className="text-lg font-medium text-foreground">5.2 Refund Policy</h3>
            <p className="text-muted-foreground">Élanor Caelure operates a limited refund policy as follows:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li><strong className="text-foreground">Monthly subscriptions:</strong> Refunds are not issued for partial billing periods. You will retain access until the end of your paid period.</li>
              <li><strong className="text-foreground">Annual subscriptions:</strong> Refund requests submitted within 7 days of the initial purchase or renewal date may be considered at Élanor Caelure' sole discretion. After 7 days, annual subscription fees are non-refundable.</li>
              <li><strong className="text-foreground">Promotional or discounted plans:</strong> Non-refundable unless required by applicable consumer protection law.</li>
            </ul>
            <p className="text-muted-foreground">
              Nothing in this refund policy limits any statutory rights you may have under the consumer protection laws of your jurisdiction.
            </p>

            <h3 className="text-lg font-medium text-foreground">5.3 Account Deletion</h3>
            <p className="text-muted-foreground">
              Deleting your account is separate from cancelling your subscription. If you delete your account, all your data, links, and page content will be permanently removed subject to our data retention obligations outlined in our Privacy Policy. Deleting your account does not automatically trigger a refund.
            </p>
          </section>

          {/* 6. Acceptable Use Policy */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">6. Acceptable Use Policy</h2>
            <p className="text-muted-foreground">
              Élanor Caelure is a general-purpose link-in-bio platform intended for lawful personal and commercial use. By using the Service, you agree to comply with this Acceptable Use Policy at all times.
            </p>

            <h3 className="text-lg font-medium text-foreground">6.1 Prohibited Content</h3>
            <p className="text-muted-foreground">You may not use Élanor Caelure to create pages, post links, or distribute content that:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>Is illegal under any applicable local, national, or international law or regulation</li>
              <li>Promotes, glorifies, or facilitates violence, terrorism, or self-harm</li>
              <li>Contains child sexual abuse material (CSAM) or any sexually exploitative content involving minors</li>
              <li>Is defamatory, harassing, threatening, or constitutes targeted abuse of any individual</li>
              <li>Infringes upon the intellectual property, privacy, or other rights of any third party</li>
              <li>Is deliberately misleading, fraudulent, or designed to deceive users (e.g. phishing pages)</li>
              <li>Promotes discrimination based on race, ethnicity, religion, gender, sexual orientation, disability, or other protected characteristics</li>
            </ul>

            <h3 className="text-lg font-medium text-foreground">6.2 Prohibited Technical Actions</h3>
            <p className="text-muted-foreground">You may not:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>Upload, embed, or link to malware, viruses, ransomware, spyware, or any other malicious code</li>
              <li>Attempt to gain unauthorized access to Élanor Caelure systems, servers, or other users' accounts</li>
              <li>Reverse-engineer, decompile, or disassemble any part of the Service</li>
              <li>Use automated bots, scrapers, or scripts to access, index, or extract data from the platform without prior written consent</li>
              <li>Interfere with or disrupt the integrity or performance of the Service or its underlying infrastructure</li>
              <li>Circumvent any security, rate-limiting, or access-control mechanisms</li>
              <li>Use the platform to generate spam, bulk unsolicited messages, or artificial traffic</li>
            </ul>

            <h3 className="text-lg font-medium text-foreground">6.3 Commercial & Affiliate Restrictions</h3>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>You may not use Élanor Caelure to operate services that directly compete with Élanor Caelure without prior written authorization.</li>
              <li>Affiliate marketing links are permitted, provided they comply with applicable disclosure laws (e.g. FTC guidelines) and do not promote prohibited content.</li>
            </ul>

            <h3 className="text-lg font-medium text-foreground">6.4 Enforcement</h3>
            <p className="text-muted-foreground">
              Élanor Caelure reserves the right — but not the obligation — to monitor content and investigate reported violations. Violations of this Acceptable Use Policy may result in:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>Removal of the offending content or links</li>
              <li>Temporary suspension of your account</li>
              <li>Permanent termination of your account without refund</li>
              <li>Reporting to relevant law enforcement authorities where required by law</li>
            </ul>
            <p className="text-muted-foreground">
              Élanor Caelure takes a zero-tolerance approach to CSAM, content that endangers minors, and targeted harassment. Such violations will result in immediate and permanent account termination and mandatory reporting to authorities.
            </p>
          </section>

          {/* 7. User Content & Intellectual Property */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">7. User Content & Intellectual Property</h2>

            <h3 className="text-lg font-medium text-foreground">7.1 Your Content</h3>
            <p className="text-muted-foreground">
              "User Content" refers to all content you submit, upload, display, or link to on Élanor Caelure, including but not limited to profile text, images, links, and custom styling. You retain full ownership of your User Content.
            </p>

            <h3 className="text-lg font-medium text-foreground">7.2 License to Élanor Caelure</h3>
            <p className="text-muted-foreground">By publishing content on Élanor Caelure, you grant Élanor Caelure a limited, non-exclusive, royalty-free, worldwide license to:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>Display and render your Élanor Caelure page to visitors as intended by the Service</li>
              <li>Store, cache, and serve your content as necessary to operate the platform</li>
              <li>Create thumbnail previews or link previews for display within the Service</li>
            </ul>
            <p className="text-muted-foreground">
              This license exists solely to operate and provide the Service. Élanor Caelure does not claim ownership of your content and will not use it for advertising or any purpose beyond operating the platform.
            </p>

            <h3 className="text-lg font-medium text-foreground">7.3 Your Representations</h3>
            <p className="text-muted-foreground">By submitting User Content, you represent and warrant that:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>You own the content or have obtained all necessary rights and permissions to post it</li>
              <li>Your content does not infringe any third-party intellectual property, privacy, or publicity rights</li>
              <li>Your content complies with these Terms and all applicable laws</li>
            </ul>

            <h3 className="text-lg font-medium text-foreground">7.4 Élanor Caelure Intellectual Property</h3>
            <p className="text-muted-foreground">
              All rights, title, and interest in and to the Élanor Caelure platform — including but not limited to the software, design, logos, trademarks, trade names, and documentation — are and remain the exclusive property of Élanor Caelure. Nothing in these Terms grants you any right to use Élanor Caelure' trademarks, logos, or branding without prior written consent.
            </p>

            <h3 className="text-lg font-medium text-foreground">7.5 Copyright, DMCA & Takedown Policy</h3>
            <p className="text-muted-foreground">
              Élanor Caelure is a platform hosting User Content and is not the author, publisher, or owner of any content uploaded, linked, or displayed by users. Accordingly, Élanor Caelure is not liable for any copyright infringement, intellectual property violations, or other unlawful content arising from User Content. Responsibility for ensuring that content does not infringe third-party rights rests solely with the user who published it.
            </p>

            <h4 className="text-base font-medium text-foreground mt-4">Filing a Copyright Takedown Request</h4>
            <p className="text-muted-foreground">
              If you are a copyright owner or an authorized representative and believe that content hosted on a Élanor Caelure page infringes your intellectual property rights, you may submit a formal takedown request to us. To be valid, your request must include all of the following:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>Your full legal name, contact email address, and relationship to the copyrighted work (owner or authorized agent).</li>
              <li>A description of the copyrighted work you claim has been infringed, including any registration numbers if applicable.</li>
              <li>The specific URL(s) of the Élanor Caelure page(s) containing the allegedly infringing content.</li>
              <li>A good-faith statement that the use of the material is not authorized by the copyright owner, its agent, or the law.</li>
              <li>A statement, made under penalty of perjury, that the information provided in the notice is accurate and that you are the copyright owner or authorized to act on their behalf.</li>
              <li>Your physical or electronic signature.</li>
            </ul>
            <p className="text-muted-foreground">
              Submit your takedown request by email to: <a href="mailto:voidlinks.help@gmail.com" className="text-primary hover:underline">voidlinks.help@gmail.com</a> with the subject line "Copyright Takedown Request". We will review valid requests and aim to respond within 5 business days. Upon verification, we will take appropriate action, which may include removing or disabling access to the infringing content.
            </p>

            <h4 className="text-base font-medium text-foreground mt-4">Counter-Notification</h4>
            <p className="text-muted-foreground">
              If you are a Élanor Caelure user whose content has been removed following a takedown request and you believe the removal was made in error or that you have the rights to the content, you may submit a counter-notification to <a href="mailto:voidlinks.help@gmail.com" className="text-primary hover:underline">voidlinks.help@gmail.com</a> with the subject line "Copyright Counter-Notice". Your counter-notice must include your contact details, identification of the removed content, a good-faith statement that the content was removed by mistake or misidentification, and your consent to jurisdiction. Élanor Caelure will review counter-notices and may reinstate content at its sole discretion.
            </p>
            <p className="text-muted-foreground">
              Submitting a false or fraudulent takedown request is a serious matter and may expose the requestor to legal liability. Élanor Caelure reserves the right to pursue claims against parties who abuse this process.
            </p>
          </section>

          {/* 8. Third-Party Links & Services */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">8. Third-Party Links & Services</h2>
            <p className="text-muted-foreground">
              Your Élanor Caelure page may contain links to external websites, platforms, and services. Élanor Caelure does not control and is not responsible for the content, privacy practices, or terms of any third-party sites you link to or that visitors access through your page.
            </p>
            <p className="text-muted-foreground">
              The inclusion of a third-party link on your Élanor Caelure page does not imply endorsement by Élanor Caelure. You are solely responsible for ensuring that any external sites you direct your audience to comply with applicable laws and do not violate these Terms.
            </p>
            <p className="text-muted-foreground">
              Élanor Caelure integrates with certain third-party services (such as Stripe for payments) to operate the platform. Your use of such integrated services is also governed by their respective terms and privacy policies.
            </p>
          </section>

          {/* 9. Privacy */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">9. Privacy</h2>
            <p className="text-muted-foreground">
              Your use of Élanor Caelure is also governed by our <Link to="/privacy-policy" className="text-primary hover:underline">Privacy Policy</Link>. The Privacy Policy explains how we collect, use, store, and share your personal information, and is incorporated into these Terms by reference.
            </p>
            <p className="text-muted-foreground">
              By using Élanor Caelure, you consent to the data practices described in our Privacy Policy.
            </p>
          </section>

          {/* 10. Service Availability & Modifications */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">10. Service Availability & Modifications</h2>

            <h3 className="text-lg font-medium text-foreground">10.1 Uptime & Availability</h3>
            <p className="text-muted-foreground">
              Élanor Caelure makes reasonable efforts to ensure the Service is available 24 hours a day, 7 days a week. However, we do not guarantee uninterrupted, error-free, or completely secure operation. The Service may be temporarily unavailable due to:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>Scheduled maintenance (we will provide advance notice where possible)</li>
              <li>Emergency security patches or infrastructure updates</li>
              <li>Third-party service outages (e.g. cloud hosting providers)</li>
              <li>Force majeure events beyond our reasonable control</li>
            </ul>

            <h3 className="text-lg font-medium text-foreground">10.2 Feature Modifications</h3>
            <p className="text-muted-foreground">
              Élanor Caelure reserves the right to modify, suspend, or discontinue any feature or aspect of the Service at any time. For material changes that affect paid tier functionality, we will provide at least 14 days' notice. We will not be liable to you or any third party for any modification, suspension, or discontinuation of Service features.
            </p>

            <h3 className="text-lg font-medium text-foreground">10.3 Beta Features</h3>
            <p className="text-muted-foreground">
              Élanor Caelure may offer experimental or beta features from time to time. Beta features are provided "as is" without warranty and may be modified or removed without notice. Use of beta features is at your own risk.
            </p>
          </section>

          {/* 11. Disclaimers & Limitation of Liability */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">11. Disclaimers & Limitation of Liability</h2>

            <h3 className="text-lg font-medium text-foreground">11.1 Disclaimer of Warranties</h3>
            <p className="text-muted-foreground uppercase text-sm leading-relaxed">
              THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED. TO THE FULLEST EXTENT PERMITTED BY APPLICABLE LAW, VOIDLINKS EXPRESSLY DISCLAIMS ALL WARRANTIES, INCLUDING BUT NOT LIMITED TO:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4 text-sm">
              <li>IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT</li>
              <li>WARRANTIES THAT THE SERVICE WILL MEET YOUR REQUIREMENTS OR BE AVAILABLE AT ANY PARTICULAR TIME</li>
              <li>WARRANTIES REGARDING THE ACCURACY, RELIABILITY, OR COMPLETENESS OF ANY CONTENT ON THE SERVICE</li>
            </ul>

            <h3 className="text-lg font-medium text-foreground">11.2 Limitation of Liability</h3>
            <p className="text-muted-foreground uppercase text-sm leading-relaxed">
              TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, VOIDLINKS AND ITS OFFICERS, DIRECTORS, EMPLOYEES, AND AFFILIATES SHALL NOT BE LIABLE FOR:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4 text-sm">
              <li>Any indirect, incidental, special, consequential, or punitive damages</li>
              <li>Loss of profits, revenue, data, goodwill, or business opportunities</li>
              <li>Damages resulting from unauthorized access to or alteration of your data</li>
              <li>Damages resulting from third-party content or services accessed through Élanor Caelure</li>
            </ul>
            <p className="text-muted-foreground uppercase text-sm leading-relaxed">
              IN NO EVENT SHALL VOIDLINKS' TOTAL AGGREGATE LIABILITY TO YOU FOR ALL CLAIMS ARISING OUT OF OR RELATING TO THESE TERMS OR THE SERVICE EXCEED THE GREATER OF: (A) THE TOTAL AMOUNT YOU PAID TO VOIDLINKS IN THE 12 MONTHS PRECEDING THE CLAIM, OR (B) USD $50.
            </p>
            <p className="text-muted-foreground text-sm">
              Some jurisdictions do not allow the exclusion of certain warranties or limitation of liability for certain types of damages. In such jurisdictions, Élanor Caelure' liability is limited to the fullest extent permitted by law.
            </p>

            <h3 className="text-lg font-medium text-foreground">11.3 Indemnification</h3>
            <p className="text-muted-foreground">
              You agree to defend, indemnify, and hold harmless Élanor Caelure and its officers, directors, employees, and agents from and against any claims, liabilities, damages, losses, and expenses (including reasonable legal fees) arising out of or in connection with:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>Your use of or inability to use the Service</li>
              <li>Your User Content</li>
              <li>Your violation of these Terms or any applicable law</li>
              <li>Your violation of any third-party rights, including intellectual property or privacy rights</li>
            </ul>
          </section>

          {/* 12. Termination */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">12. Termination</h2>

            <h3 className="text-lg font-medium text-foreground">12.1 Termination by You</h3>
            <p className="text-muted-foreground">
              You may stop using Élanor Caelure at any time and delete your account via your account settings. Deletion of your account terminates your rights under these Terms immediately, subject to any provisions that by their nature should survive termination (see Section 12.3).
            </p>

            <h3 className="text-lg font-medium text-foreground">12.2 Termination by Élanor Caelure</h3>
            <p className="text-muted-foreground">
              Élanor Caelure may suspend or permanently terminate your account, with or without notice, if we determine in our sole discretion that you have:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>Violated these Terms or our Acceptable Use Policy</li>
              <li>Engaged in fraudulent, abusive, or illegal activity</li>
              <li>Posed a risk to the security or integrity of the platform or other users</li>
              <li>Failed to pay applicable subscription fees after reasonable notice</li>
            </ul>
            <p className="text-muted-foreground">
              Upon termination by Élanor Caelure for cause, you will not be entitled to a refund of any prepaid fees. Élanor Caelure may also pursue any available legal remedies.
            </p>

            <h3 className="text-lg font-medium text-foreground">12.3 Effect of Termination</h3>
            <p className="text-muted-foreground">Upon termination or expiration of your account for any reason:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>Your access to the Service and all paid features will immediately cease</li>
              <li>Your Élanor Caelure page will be taken offline and no longer accessible to the public</li>
              <li>Élanor Caelure may delete your User Content in accordance with our Privacy Policy</li>
            </ul>
            <p className="text-muted-foreground">
              Sections that by their nature survive termination shall continue to apply, including but not limited to: Content Ownership (Section 7), Disclaimers (Section 11), Governing Law (Section 13), and any outstanding payment obligations.
            </p>
          </section>

          {/* 13. Governing Law & Dispute Resolution */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">13. Governing Law & Dispute Resolution</h2>

            <h3 className="text-lg font-medium text-foreground">13.1 Governing Law</h3>
            <p className="text-muted-foreground">
              These Terms shall be governed by and construed in accordance with applicable law. As Élanor Caelure serves a global user base, disputes will generally be resolved under the laws of the jurisdiction in which Élanor Caelure is incorporated, unless mandatory consumer protection laws of your local jurisdiction provide otherwise.
            </p>

            <h3 className="text-lg font-medium text-foreground">13.2 Informal Resolution</h3>
            <p className="text-muted-foreground">
              Before initiating any formal legal proceeding, you agree to attempt to resolve any dispute with Élanor Caelure informally by contacting us at <a href="mailto:voidlinks.help@gmail.com" className="text-primary hover:underline">voidlinks.help@gmail.com</a> with a written description of the dispute. Élanor Caelure will attempt to respond within 30 days. Most concerns can be resolved this way.
            </p>

            <h3 className="text-lg font-medium text-foreground">13.3 Formal Disputes</h3>
            <p className="text-muted-foreground">
              If informal resolution fails, disputes may be submitted to binding arbitration or brought before the courts of competent jurisdiction, as required by applicable law in your region. Nothing in this section prevents either party from seeking urgent injunctive or equitable relief from a court of competent jurisdiction.
            </p>

            <h3 className="text-lg font-medium text-foreground">13.4 Class Action Waiver</h3>
            <p className="text-muted-foreground">
              To the fullest extent permitted by applicable law, you agree to resolve disputes on an individual basis and waive any right to participate in a class action lawsuit or class-wide arbitration against Élanor Caelure.
            </p>
          </section>

          {/* 14. Changes to These Terms */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">14. Changes to These Terms</h2>
            <p className="text-muted-foreground">
              Élanor Caelure may update or modify these Terms at any time. The nature of our notification will depend on the significance of the changes:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li><strong className="text-foreground">Material changes</strong> (e.g. changes to payment terms, liability, or user rights): We will notify you at least 14 days in advance via email to your registered address and via a notice on the platform dashboard.</li>
              <li><strong className="text-foreground">Minor or clarifying changes:</strong> We will update the "Last Updated" date at the top of this document. Continued use of the Service constitutes acceptance.</li>
            </ul>
            <p className="text-muted-foreground">
              If you do not agree to the revised Terms, you must stop using the Service and may delete your account before the revised Terms take effect. Your continued use of Élanor Caelure after the effective date of any changes constitutes your acceptance of the revised Terms.
            </p>
          </section>

          {/* 15. General Provisions */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">15. General Provisions</h2>

            <h3 className="text-lg font-medium text-foreground">15.1 Entire Agreement</h3>
            <p className="text-muted-foreground">
              These Terms, together with the Privacy Policy and any other policies incorporated by reference, constitute the entire agreement between you and Élanor Caelure regarding the Service and supersede all prior agreements or understandings.
            </p>

            <h3 className="text-lg font-medium text-foreground">15.2 Severability</h3>
            <p className="text-muted-foreground">
              If any provision of these Terms is found to be invalid, illegal, or unenforceable by a court of competent jurisdiction, that provision will be modified to the minimum extent necessary to make it enforceable, and the remaining provisions will continue in full force and effect.
            </p>

            <h3 className="text-lg font-medium text-foreground">15.3 Waiver</h3>
            <p className="text-muted-foreground">
              Élanor Caelure' failure to enforce any right or provision of these Terms shall not constitute a waiver of that right or provision. Any waiver must be made in writing and signed by an authorized representative of Élanor Caelure to be effective.
            </p>

            <h3 className="text-lg font-medium text-foreground">15.4 Assignment</h3>
            <p className="text-muted-foreground">
              You may not assign or transfer your rights or obligations under these Terms without Élanor Caelure' prior written consent. Élanor Caelure may freely assign these Terms in connection with a merger, acquisition, or sale of assets without your consent, subject to the notice requirements in our Privacy Policy.
            </p>

            <h3 className="text-lg font-medium text-foreground">15.5 Force Majeure</h3>
            <p className="text-muted-foreground">
              Élanor Caelure shall not be liable for any failure or delay in performance resulting from circumstances beyond our reasonable control, including but not limited to natural disasters, acts of war, government actions, internet outages, or third-party service failures.
            </p>
          </section>

          {/* 16. Contact Us */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">16. Contact Us</h2>
            <p className="text-muted-foreground">
              If you have any questions, concerns, or notices regarding these Terms of Service, please contact us:
            </p>
            <ul className="list-none text-muted-foreground space-y-1 ml-4">
              <li>Email: <a href="mailto:voidlinks.help@gmail.com" className="text-primary hover:underline">voidlinks.help@gmail.com</a></li>
              <li>Subject line for legal inquiries: "Terms of Service Inquiry"</li>
              <li>Response time: We aim to respond within 5 business days.</li>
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

export default TermsOfService;
