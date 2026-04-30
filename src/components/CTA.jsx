import { Section } from './Section';
import { Button } from './Button';
import { Container } from './Container';

export function CTA() {
  return (
    <Section id="contact" className="bg-background py-20">
      <Container>
        <div className="text-center max-w-3xl mx-auto">
          {/* Heading */}
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-balance">
            Ready to Find Your <span className="text-accent">Perfect Property</span>?
          </h2>

          {/* Subtext */}
          <p className="text-lg text-text-secondary mb-10 text-balance">
            Let our experts help you navigate the premium real estate market and find the property that matches your vision.
          </p>

          {/* Button */}
          <Button variant="primary" size="lg">
            Schedule Your Consultation
          </Button>
        </div>
      </Container>
    </Section>
  );
}
