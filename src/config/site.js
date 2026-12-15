export const siteConfig = {
  name: 'nexora',
  // Real registration/onboarding URL is still an open decision (see PRODUCT.md).
  // Override per-environment via VITE_GET_STARTED_URL; falls back to the deployed
  // app URL already linked from the hero.
  getStartedUrl:
    import.meta.env.VITE_GET_STARTED_URL || 'https://nexora-psi-inky.vercel.app/',
  navigation: [
    { label: 'Product', href: '#product' },
    { label: 'How it works', href: '#how-it-works' },
    { label: 'Why Nexora', href: '#why-nexora' },
  ],
};
