import { Link } from '@/lib/router-compat';
import { ArrowLeft } from 'lucide-react';
import Seo from '@/components/Seo';
import VoidLogo from '@/components/VoidLogo';
import Footer from '@/components/Footer';

const RefundPolicy = () => {
  return (
    <>
      <Seo title="Refund Notice | Élanor Caelure" description="Élanor Caelure is members-only and does not charge for membership." path="/refund-policy" />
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
              <h1 className="text-3xl font-display font-bold text-foreground mb-2">Refund Notice</h1>
              <p className="text-muted-foreground">Élanor Caelure · by Élanor</p>
              <p className="text-sm text-muted-foreground/60">Last Updated: June 10, 2026</p>
            </div>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">1. Membership Is Not Purchased</h2>
              <p className="text-muted-foreground leading-relaxed">
                Caelure is a curated, members-only House. Membership is granted by application and review, not by purchase. There are no subscription tiers, no recurring charges, and no paid upgrades associated with membership at Caelure.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Because membership itself is not sold, no refund process for membership applies — there is no transaction to refund.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">2. Incidental Charges</h2>
              <p className="text-muted-foreground leading-relaxed">
                If, in the future, the House offers optional ancillary services or House goods that involve a charge, the terms of any refund will be presented at the point of purchase and will be governed by the consumer protection laws applicable to your jurisdiction. Nothing in this notice limits any statutory consumer rights you may have.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">3. Unauthorized Charges</h2>
              <p className="text-muted-foreground leading-relaxed">
                If you ever see a charge attributed to Caelure that you did not authorize, please write to{' '}
                <a href="mailto:voidlinks.help@gmail.com" className="text-primary hover:underline">voidlinks.help@gmail.com</a>{' '}
                immediately. We will investigate promptly. As Caelure does not bill its members, any such charge would warrant immediate review.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">4. Closing Your Account</h2>
              <p className="text-muted-foreground leading-relaxed">
                You may close your member account at any time from your settings. Closing your account removes your Caelure page and content in accordance with our{' '}
                <Link to="/privacy-policy" className="text-primary hover:underline">Privacy Policy</Link>. No refunds arise from account closure as no fees are charged for membership.
              </p>
            </section>

            <div className="border-t border-border/30 pt-6 text-center">
              <p className="text-sm text-muted-foreground/60">
                © {new Date().getFullYear()} Élanor. Caelure is a House of Élanor.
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
