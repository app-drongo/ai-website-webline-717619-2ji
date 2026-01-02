'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, CheckCircle, Zap, Clock } from 'lucide-react';
import Image from 'next/image';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  badge: 'Trusted by 10,000+ businesses',
  title: 'Invoice smarter, get paid faster',
  subtitle:
    'Streamlined invoicing that gets you paid faster and keeps you focused on growth. Simple, professional, and built for small business success.',
  ctaText: 'Start Free Trial',
  ctaHref: '/signup',
  secondaryCtaText: 'Watch Demo',
  secondaryCtaHref: '/demo',
  logoUrl:
    'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=120&h=120&fit=crop&crop=center',
  logoAlt: 'Company Logo',
  features: [
    'Send professional invoices in seconds',
    'Automated payment reminders',
    'Real-time payment tracking',
  ],
  trustIndicators: ['No setup fees', 'Cancel anytime', 'Bank-level security'],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();

  const handlePrimaryClick = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  return (
    <section
      id="hero"
      className="bg-background text-foreground min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-4xl mx-auto text-center space-y-8">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="relative w-16 h-16 sm:w-20 sm:h-20">
            <Image
              src={config.logoUrl}
              alt={config.logoAlt}
              data-editable-src="logoUrl"
              fill
              className="object-contain rounded-lg"
              priority
            />
          </div>
        </div>

        {/* Badge */}
        <div className="flex justify-center">
          <Badge
            variant="secondary"
            className="bg-muted text-muted-foreground px-4 py-2 text-sm font-medium rounded-full"
          >
            <Zap className="w-4 h-4 mr-2" />
            <span data-editable="badge">{config.badge}</span>
          </Badge>
        </div>

        {/* Main Heading */}
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
            <span data-editable="title">{config.title}</span>
          </h1>

          <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Feature List */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-sm text-muted-foreground">
          {config.features.map((feature, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-primary" />
              <span data-editable={`features[${idx}]`}>{feature}</span>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Button
            size="lg"
            onClick={handlePrimaryClick}
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-lg font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <span data-editable="ctaText">{config.ctaText}</span>
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>

          <Button
            variant="outline"
            size="lg"
            onClick={handleSecondaryClick}
            data-editable-href="secondaryCtaHref"
            data-href={config.secondaryCtaHref}
            className="border-border text-foreground hover:bg-accent hover:text-accent-foreground px-8 py-3 text-lg font-semibold rounded-lg transition-all duration-200"
          >
            <Clock className="w-5 h-5 mr-2" />
            <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
          </Button>
        </div>

        {/* Trust Indicators */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 pt-8 text-sm text-muted-foreground border-t border-border">
          {config.trustIndicators.map((indicator, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-primary" />
              <span data-editable={`trustIndicators[${idx}]`}>{indicator}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
