import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import VoidLogo from '@/components/VoidLogo';
import Footer from '@/components/Footer';

const PrivacyPolicy = () => {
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
            <h1 className="text-3xl font-display font-bold text-foreground mb-2">Privacy Policy</h1>
            <p className="text-muted-foreground">VoidLinks</p>
            <p className="text-sm text-muted-foreground/60">Last Updated: 4 January, 2026</p>
          </div>

          <p className="text-muted-foreground leading-relaxed">
            VoidLinks ("we", "our", "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, protect, and disclose information when you use our platform.
          </p>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">1. Information We Collect</h2>
            
            <div className="space-y-3">
              <h3 className="text-lg font-medium text-foreground/90">a) Information you provide</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
                <li>Email address</li>
                <li>Username and profile details</li>
                <li>Subscription plan details</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-medium text-foreground/90">b) Information collected automatically</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
                <li>IP address</li>
                <li>Browser and device information</li>
                <li>Usage data such as pages visited and feature interactions</li>
              </ul>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">2. How We Use Information</h2>
            <p className="text-muted-foreground">We use collected information to:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>Create and manage user accounts</li>
              <li>Provide and maintain platform features</li>
              <li>Process subscriptions and access control</li>
              <li>Improve performance, security, and user experience</li>
              <li>Communicate service-related updates</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">3. Data Sharing & Disclosure</h2>
            <p className="text-muted-foreground">
              We do not sell, rent, or share user data with third-party websites, advertisers, or marketing platforms.
            </p>
            <p className="text-muted-foreground">User data may be disclosed only in the following situations:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>When required to comply with applicable laws, regulations, court orders, or government requests</li>
              <li>To protect the rights, safety, and security of VoidLinks, its users, or the public</li>
              <li>To process payments securely through trusted payment providers (such as Stripe)</li>
            </ul>
            <p className="text-muted-foreground">
              Payment information is handled directly by the payment processor and is never stored on our servers.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">4. Data Security</h2>
            <p className="text-muted-foreground">
              We use reasonable technical and organizational measures to protect user data. However, no online platform can guarantee complete security.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">5. Cookies</h2>
            <p className="text-muted-foreground">
              VoidLinks may use cookies or similar technologies to maintain sessions, improve functionality, and analyze usage. Disabling cookies may affect some features.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">6. User Rights</h2>
            <p className="text-muted-foreground">You may:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>Access or update your personal data</li>
              <li>Request account and data deletion</li>
            </ul>
            <p className="text-muted-foreground">
              Requests can be sent to{' '}
              <a href="mailto:glaciertechnologies.official@gmail.com" className="text-primary hover:underline">
                glaciertechnologies.official@gmail.com
              </a>.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">7. Children's Privacy</h2>
            <p className="text-muted-foreground">
              VoidLinks is not intended for children under the age of 13. We do not knowingly collect personal data from children.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">8. Policy Updates</h2>
            <p className="text-muted-foreground">
              We may update this Privacy Policy from time to time. Changes will be posted on this page with a revised date.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">9. Contact</h2>
            <p className="text-muted-foreground">
              For privacy-related inquiries, contact:{' '}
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

export default PrivacyPolicy;