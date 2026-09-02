interface MembershipBenefitsProps {
  variant?: 'full' | 'compact';
  className?: string;
}

const memberBenefits = [
  'Early access to new Élanor products and features',
  'Access to members-only spaces and experiences',
  'Exclusive premium themes and visual collections',
  'Advanced profile customization options',
  'Exclusive profile decorations and digital assets',
  'Priority access during limited releases',
  'Access to private member discussions',
  'Invitations to members-only events',
  'Access to the Élanor Journal',
  'Curated essays, reports, and insights',
  'Access to the Élanor Digital Library',
  'Exclusive founder notes and updates',
  'Member recognition within the Élanor ecosystem',
  'Opportunities to be featured within the community',
  'Priority support and concierge assistance',
  'Personalized recommendations and discovery experiences',
  'Access to beta programs and experimental features',
  'Exclusive Le Conservatoire content and releases',
  'Premium creator and publishing tools',
  'Enhanced analytics and insights',
  'Future access to member-exclusive physical experiences',
  'Eligibility for future member rewards and recognition programs',
];

const foundingBenefits = [
  'Permanent Founding Member Badge',
  'Recognition in the Élanor Archive',
  'Founding Member Certificate',
  'Lifetime Founding Status',
  'Priority access to future programs and releases',
  'Eligibility for Founding Member recognition within future Élanor spaces',
  'Exclusive Founding Member communications and updates',
];

const Section = ({ eyebrow, title, items, gilded }: { eyebrow: string; title: string; items: string[]; gilded?: boolean }) => (
  <div className="space-y-5">
    <div>
      <p className="text-[10px] tracking-[0.45em] uppercase text-muted-foreground">{eyebrow}</p>
      <h3
        className="font-display text-2xl md:text-3xl tracking-tight mt-2"
        style={gilded ? {
          backgroundImage: 'linear-gradient(110deg, #f5f0e6 0%, #9C7E4E 50%, #f5f0e6 100%)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent',
        } : { color: 'hsl(var(--foreground))' }}
      >
        {title}
      </h3>
    </div>
    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
      {items.map((b) => (
        <li key={b} className="flex items-start gap-3 text-sm text-foreground/80 leading-relaxed">
          <span
            className="mt-2 h-[1px] w-3 flex-shrink-0"
            style={{ background: gilded ? '#9C7E4E' : 'hsl(var(--foreground)/0.5)' }}
          />
          <span>{b}</span>
        </li>
      ))}
    </ul>
  </div>
);

const MembershipBenefits = ({ className = '' }: MembershipBenefitsProps) => {
  return (
    <article
      className={`relative rounded-2xl border border-border/60 bg-card/40 backdrop-blur-sm p-8 md:p-12 space-y-12 overflow-hidden ${className}`}
    >
      {/* Hairline top gilt */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #9C7E4Eaa, transparent)' }}
      />

      {/* Header */}
      <header className="text-center max-w-2xl mx-auto space-y-3">
        <p className="text-[10px] tracking-[0.5em] uppercase text-muted-foreground">The House of Élanor</p>
        <h2 className="font-display text-3xl md:text-4xl tracking-tight text-foreground">
          Membership Benefits
        </h2>
        <p className="text-sm md:text-base text-muted-foreground italic leading-relaxed pt-2">
          As an Élanor Member, you receive access to a carefully curated collection of benefits
          designed to enhance your digital experience.
        </p>
      </header>

      <Section eyebrow="I. The Member" title="Standard Membership" items={memberBenefits} />

      {/* Divider */}
      <div className="flex items-center gap-4">
        <div className="flex-1 h-px bg-border/60" />
        <span className="text-[10px] tracking-[0.4em] uppercase text-[#9C7E4E]">◆ Founding ◆</span>
        <div className="flex-1 h-px bg-border/60" />
      </div>

      <Section
        eyebrow="II. The Earliest Circle"
        title="Founding Membership"
        items={foundingBenefits}
        gilded
      />
      <p className="text-xs text-muted-foreground italic text-center -mt-6">
        Available only to the earliest members of Élanor.
      </p>

      {/* Application notice */}
      <footer className="border-t border-border/60 pt-8 space-y-3 text-center max-w-2xl mx-auto">
        <p className="text-[10px] tracking-[0.45em] uppercase text-muted-foreground">Application Notice</p>
        <p className="text-sm text-foreground/80 leading-relaxed">
          Membership at Élanor is granted to individuals who value excellence, creativity, and
          intentional living.
        </p>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Applications are reviewed to preserve the quality and character of the House. Membership
          is a privilege, not an entitlement. We reserve the right to approve or decline any
          application at our discretion.
        </p>
      </footer>
    </article>
  );
};

export default MembershipBenefits;
