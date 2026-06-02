// Page effects intentionally removed for the luxury aesthetic.
// Profiles may still carry a `page_effect` value from before; we silently render nothing.
interface PageEffectsProps {
  effect?: string | null;
}

const PageEffects = (_props: PageEffectsProps) => null;

export default PageEffects;
