import { Button } from './Button';
import { Container } from './Container';
import Logo from "../asset/logoNObg.png";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border transition-smooth">
      <Container>
        <div className="flex items-center justify-between h-15">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-bold tracking-tight">
             <img src={Logo} alt="" className='w-full h-[80px]' />
            </h1>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-text-secondary hover:text-text-primary transition-smooth text-sm font-medium">
              Home
            </a>
            <a href="#properties" className="text-text-secondary hover:text-text-primary transition-smooth text-sm font-medium">
              Properties
            </a>
            <a href="#about" className="text-text-secondary hover:text-text-primary transition-smooth text-sm font-medium">
              About
            </a>
            <a href="#contact" className="text-text-secondary hover:text-text-primary transition-smooth text-sm font-medium">
              Contact
            </a>
          </div>

          {/* CTA Button */}
          <Button variant="primary" size="md">
            Book Inspection
          </Button>
        </div>
      </Container>
    </nav>
  );
}
