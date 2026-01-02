'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Mail, Twitter, Linkedin } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  companyName: 'Webline',
  tagline: 'Streamlined invoicing that gets you paid faster and keeps you focused on growth.',
  copyright: '© 2024 Webline. All rights reserved.',

  // Company section
  companyLinks: [
    { label: 'About', href: '/about' },
    { label: 'Careers', href: '/careers' },
  ],

  // Legal section
  legalLinks: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],

  // Social section
  socialLinks: [
    { label: 'Email', href: 'mailto:hello@webline.com', icon: 'mail' },
    { label: 'Twitter', href: 'https://twitter.com/webline', icon: 'twitter' },
  ],

  // Contact info
  contactEmail: 'hello@webline.com',
  supportEmail: 'support@webline.com',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleLinkClick = (href: string) => {
    if (href.startsWith('mailto:') || href.startsWith('http')) {
      window.open(href, '_blank');
    } else {
      navigate(href);
    }
  };

  const renderIcon = (iconType: string) => {
    switch (iconType) {
      case 'mail':
        return <Mail className="h-5 w-5" />;
      case 'twitter':
        return <Twitter className="h-5 w-5" />;
      case 'linkedin':
        return <Linkedin className="h-5 w-5" />;
      default:
        return null;
    }
  };

  return (
    <section id="footer" className="bg-background text-foreground border-t border-border">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand section */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="text-lg font-semibold mb-4">
              <span data-editable="companyName">{config.companyName}</span>
            </h3>
            <p className="text-sm text-muted-foreground mb-4 max-w-xs">
              <span data-editable="tagline">{config.tagline}</span>
            </p>
            <div className="flex space-x-4">
              {config.socialLinks.map((social, idx) => (
                <Button
                  key={idx}
                  variant="ghost"
                  size="sm"
                  onClick={() => handleLinkClick(social.href)}
                  data-editable-href={`socialLinks[${idx}].href`}
                  data-href={social.href}
                  className="h-9 w-9 p-0 hover:bg-accent hover:text-accent-foreground"
                  aria-label={social.label}
                >
                  {renderIcon(social.icon)}
                </Button>
              ))}
            </div>
          </div>

          {/* Company links */}
          <div>
            <h4 className="text-sm font-medium mb-4 text-foreground">Company</h4>
            <ul className="space-y-3">
              {config.companyLinks.map((link, idx) => (
                <li key={idx}>
                  <Button
                    variant="ghost"
                    onClick={() => handleLinkClick(link.href)}
                    data-editable-href={`companyLinks[${idx}].href`}
                    data-href={link.href}
                    className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground hover:bg-transparent"
                  >
                    <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal links */}
          <div>
            <h4 className="text-sm font-medium mb-4 text-foreground">Legal</h4>
            <ul className="space-y-3">
              {config.legalLinks.map((link, idx) => (
                <li key={idx}>
                  <Button
                    variant="ghost"
                    onClick={() => handleLinkClick(link.href)}
                    data-editable-href={`legalLinks[${idx}].href`}
                    data-href={link.href}
                    className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground hover:bg-transparent"
                  >
                    <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="text-sm font-medium mb-4 text-foreground">Contact</h4>
            <div className="space-y-3">
              <Button
                variant="ghost"
                onClick={() => handleLinkClick(`mailto:${config.contactEmail}`)}
                data-editable-href="contactEmail"
                data-href={`mailto:${config.contactEmail}`}
                className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground hover:bg-transparent justify-start"
              >
                <span data-editable="contactEmail">{config.contactEmail}</span>
              </Button>
              <Button
                variant="ghost"
                onClick={() => handleLinkClick(`mailto:${config.supportEmail}`)}
                data-editable-href="supportEmail"
                data-href={`mailto:${config.supportEmail}`}
                className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground hover:bg-transparent justify-start"
              >
                <span data-editable="supportEmail">{config.supportEmail}</span>
              </Button>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Copyright */}
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            <span data-editable="copyright">{config.copyright}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
