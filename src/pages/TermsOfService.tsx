import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import VoidLogo from '@/components/VoidLogo';
import Footer from '@/components/Footer';

const TermsOfService = () => {
  return (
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
            <p className="text-muted-foreground">VoidLinks</p>
            <p className="text-sm text-muted-foreground/60">Last Updated: 4 January, 2026</p>
          </div>

          <p className="text-muted-foreground leading-relaxed">
            By accessing or using VoidLinks, you agree to these Terms of Service. If you do not agree, please do not use the platform.
          </p>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">1. Service Description</h2>
            <p className="text-muted-foreground">
              VoidLinks is a software-as-a-service (SaaS) platform that allows users to create customizable link-in-bio pages and access premium features through paid subscriptions.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">2. Account Responsibility</h2>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>You are responsible for maintaining the security of your account</li>
              <li>You must provide accurate and current information</li>
              <li>All activity under your account is your responsibility</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">3. Subscriptions & Payments</h2>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>Certain features require an active paid subscription</li>
              <li>Subscriptions are billed on a recurring basis (monthly or yearly)</li>
              <li>Pricing and plans may change with prior notice</li>
            </ul>
            <p className="text-muted-foreground">
              Payments are processed securely via third-party payment providers.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">4. Cancellations & Refunds</h2>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>Subscriptions can be cancelled at any time</li>
              <li>Access remains active until the end of the billing cycle</li>
              <li>Refunds are governed by our <Link to="/refund-policy" className="text-primary hover:underline">Refund Policy</Link></li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">5. Acceptable Use</h2>
            <p className="text-muted-foreground">You agree not to:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>Use the platform for illegal or harmful activities</li>
              <li>Upload malicious code, spam, or misleading content</li>
              <li>Attempt to disrupt, exploit, or reverse-engineer the platform</li>
            </ul>
            <p className="text-muted-foreground">Violations may result in suspension or termination.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">6. Content Ownership</h2>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>You retain ownership of your content</li>
              <li>You grant VoidLinks permission to display your content solely for platform operation</li>
              <li>VoidLinks does not claim ownership of user content</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">7. Legal Compliance</h2>
            <p className="text-muted-foreground">
              VoidLinks complies with applicable laws and regulations. We may disclose user information when legally required by government authorities, courts, or law enforcement, limited strictly to what is required.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">8. Service Availability</h2>
            <p className="text-muted-foreground">
              We aim for reliable service but do not guarantee uninterrupted or error-free operation. Features may be modified or discontinued at any time.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">9. Limitation of Liability</h2>
            <p className="text-muted-foreground">
              VoidLinks is provided "as is." We are not liable for data loss, business interruption, or indirect damages resulting from platform use.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">10. Termination</h2>
            <p className="text-muted-foreground">
              We may suspend or terminate accounts that violate these Terms. Users may stop using the service at any time.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">11. Changes to Terms</h2>
            <p className="text-muted-foreground">
              Continued use of VoidLinks after updates constitutes acceptance of revised terms.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">12. Contact</h2>
            <p className="text-muted-foreground">
              For questions regarding these Terms, contact:{' '}
              <a href="mailto:glaciertechnologies.official@gmail.com" className="text-primary hover:underline">
                glaciertechnologies.official@gmail.com
              </a>
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default TermsOfService;