import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import VoidLogo from '@/components/VoidLogo';
import Footer from '@/components/Footer';

const RefundPolicy = () => {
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
            <h1 className="text-3xl font-display font-bold text-foreground mb-2">Refund Policy</h1>
            <p className="text-muted-foreground">VoidLinks</p>
            <p className="text-sm text-muted-foreground/60">Last Updated: 4 January, 2026</p>
          </div>

          <p className="text-muted-foreground leading-relaxed">
            VoidLinks offers subscription-based digital services. By subscribing, you gain immediate access to premium platform features.
          </p>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">1. No Partial-Use Refunds</h2>
            <p className="text-muted-foreground">
              Due to the nature of digital services, refunds are not provided for partially used subscription periods.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">2. Eligible Refund Cases</h2>
            <p className="text-muted-foreground">Refunds may be considered if:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>You were charged incorrectly due to a billing error</li>
              <li>Premium features were inaccessible due to a verified platform issue</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">3. Request Timeline</h2>
            <p className="text-muted-foreground">
              Refund requests must be submitted within 7 days of the charge by contacting{' '}
              <a href="mailto:glaciertechnologies.official@gmail.com" className="text-primary hover:underline">
                glaciertechnologies.official@gmail.com
              </a>.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">4. Processing Time</h2>
            <p className="text-muted-foreground">
              Approved refunds will be processed to the original payment method within 5–10 business days, depending on the payment provider.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">5. Cancellation Policy</h2>
            <p className="text-muted-foreground">
              Subscriptions can be cancelled at any time. Access remains active until the end of the current billing cycle.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">6. Abuse Prevention</h2>
            <p className="text-muted-foreground">
              VoidLinks reserves the right to deny refund requests that do not meet eligibility criteria or appear abusive.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default RefundPolicy;