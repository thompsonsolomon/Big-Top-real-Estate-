import { Container } from './Container';

export function Footer() {
  return (
    <footer className="bg-surface border-t border-border py-12">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center">
                <img src="/logormvbg.png" alt="" className='w-[80px] h-[80px]' />
            </div>

            <p className="text-text-secondary text-sm">
              Premium verified properties for discerning investors and homeowners.
            </p>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-text-primary mb-4">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-text-secondary text-sm hover:text-text-primary transition-smooth">About Us</a></li>
              <li><a href="#" className="text-text-secondary text-sm hover:text-text-primary transition-smooth">Careers</a></li>
              <li><a href="#" className="text-text-secondary text-sm hover:text-text-primary transition-smooth">Press</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-text-primary mb-4">Support</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-text-secondary text-sm hover:text-text-primary transition-smooth">Help Center</a></li>
              <li><a href="#" className="text-text-secondary text-sm hover:text-text-primary transition-smooth">Contact Us</a></li>
              <li><a href="#" className="text-text-secondary text-sm hover:text-text-primary transition-smooth">FAQ</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-text-primary mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-text-secondary text-sm hover:text-text-primary transition-smooth">Privacy Policy</a></li>
              <li><a href="#" className="text-text-secondary text-sm hover:text-text-primary transition-smooth">Terms of Service</a></li>
              <li><a href="#" className="text-text-secondary text-sm hover:text-text-primary transition-smooth">Cookies</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-text-secondary text-sm">
            © 2024 Bigtoprealestate. All rights reserved.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="https://www.instagram.com/bigtoprealestate/" className="text-text-secondary text-sm hover:text-text-primary transition-smooth">Twitter</a>
            <a href="https://www.instagram.com/bigtoprealestate/" className="text-text-secondary text-sm hover:text-text-primary transition-smooth">LinkedIn</a>
            <a href="https://www.instagram.com/bigtoprealestate/" className="text-text-secondary text-sm hover:text-text-primary transition-smooth">Instagram</a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
