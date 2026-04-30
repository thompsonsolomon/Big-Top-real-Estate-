import { Button } from "./Button";
import { Container } from "./Container";

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/hero-bg.jpg" // replace with your image
          alt="Luxury property"
          className="w-full h-full object-cover"
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/70" />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black" />
      </div>

      {/* Glow effect */}
      <div className="absolute w-[600px] h-[600px] bg-yellow-500/10 blur-[150px] rounded-full top-[-100px] left-[-100px]" />
      <div className="absolute w-[400px] h-[400px] bg-yellow-500/10 blur-[120px] rounded-full bottom-[-100px] right-[-100px]" />

      <Container className="relative z-10">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto py-20">
          
          {/* Small label */}
          <span className="text-accent uppercase tracking-widest text-sm mb-4">
            Trusted Real Estate Platform
          </span>

          {/* Heading */}
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-white leading-tight">
            Own Verified Property with{" "}
            <span className="text-accent">Confidence</span>
          </h2>

          {/* Subtext */}
          <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-2xl">
            Discover premium properties backed by verified documents,
            transparent pricing, and trusted agents across Nigeria.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" size="lg">
              Explore Properties
            </Button>

            <Button variant="secondary" size="lg">
              Learn More
            </Button>
          </div>

          {/* Extra trust indicators */}
          <div className="flex gap-8 mt-12 text-gray-400 text-sm">
            <span>✔ Verified Listings</span>
            <span>✔ Secure Deals</span>
            <span>✔ Trusted Agents</span>
          </div>
        </div>
      </Container>
    </section>
  );
}