import { Section } from './Section';
import { Card } from './Card';

const benefits = [
  {
    id: 1,
    title: 'Verified Properties',
    description: 'Every property undergoes comprehensive verification to ensure authenticity and legal compliance.',
  },
  {
    id: 2,
    title: 'Expert Guidance',
    description: 'Our team of experienced real estate professionals guides you through every step of the process.',
  },
  {
    id: 3,
    title: 'Transparent Pricing',
    description: 'Clear pricing structure with no hidden fees. What you see is what you pay.',
  },
  {
    id: 4,
    title: 'Secure Transactions',
    description: 'All transactions are protected with industry-standard security measures and legal safeguards.',
  },
  {
    id: 5,
    title: 'Premium Support',
    description: '24/7 customer support available to assist with inquiries and concerns.',
  },
  {
    id: 6,
    title: 'Investment Guaranteed',
    description: 'Peace of mind with our satisfaction guarantee and post-purchase support.',
  },
];

export function WhyChooseUs() {
  return (
    <Section id="about" className="bg-surface">
      {/* Header */}
      <div className="mb-16">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
          Why Choose <span className="text-accent">Bigtoprealestate</span>
        </h2>
        <p className="text-lg text-text-secondary max-w-2xl">
          We set the standard for premium real estate with integrity, expertise, and transparency.
        </p>
      </div>

      {/* Grid of Benefits */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {benefits.map((benefit) => (
          <Card key={benefit.id} className="flex flex-col">
            {/* Icon Placeholder */}
            <div className="w-12 h-12 bg-gradient-to-br from-accent/20 to-accent/10 rounded-md mb-4 flex items-center justify-center border border-accent/30">
              <span className="text-accent font-bold text-lg">✓</span>
            </div>

            {/* Title and Description */}
            <h3 className="text-lg font-bold text-text-primary mb-2">
              {benefit.title}
            </h3>
            <p className="text-text-secondary text-sm leading-relaxed">
              {benefit.description}
            </p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
