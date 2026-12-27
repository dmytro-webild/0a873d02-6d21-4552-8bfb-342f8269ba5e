export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/features', label: 'Features', pageFile: 'FeaturesPage' },
  { path: '/pricing', label: 'Pricing', pageFile: 'PricingPage' },
  { path: '/about', label: 'About', pageFile: 'AboutPage' },
  { path: '/contact', label: 'Contact', pageFile: 'ContactPage' },
  { path: '/privacy', label: 'Privacy Policy', pageFile: 'PrivacyPolicyPage' },
  { path: '/terms', label: 'Terms of Use', pageFile: 'TermsOfUsePage' },
];
