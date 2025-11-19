import { Instagram, Facebook, Youtube, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-serif mb-4 text-secondary">
              Judith Creatives
            </h3>
            <p className="text-background/80 mb-4">
              Capturing moments. Creating stories.
            </p>
            <p className="text-background/80">
              Videography • Photography • Camera Confidence Coaching
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4">Quick Links</h4>
            <ul className="space-y-2 text-background/80">
              <li>Services</li>
              <li>Portfolio</li>
              <li>Courses</li>
              <li>About</li>
              <li>Contact</li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="mb-4">Get in Touch</h4>
            <div className="space-y-3 text-background/80">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+234 XXX XXX XXXX</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>hello@judithcreatives.com</span>
              </div>
              <div className="flex gap-4 mt-4">
                <Instagram className="w-5 h-5 hover:text-secondary cursor-pointer transition-colors" />
                <Facebook className="w-5 h-5 hover:text-secondary cursor-pointer transition-colors" />
                <Youtube className="w-5 h-5 hover:text-secondary cursor-pointer transition-colors" />
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 mt-8 pt-8 text-center text-background/60">
          <p>&copy; {new Date().getFullYear()} Judith Creatives. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
