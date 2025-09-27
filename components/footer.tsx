import { Heart, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer id="contact" className="bg-card border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-primary mb-4">SAHARA</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Your safe space for mental health support, guidance, and peer connection. Together, we create a community
              where no student faces mental health challenges alone.
            </p>
            <div className="flex items-center text-muted-foreground">
              <Heart className="w-4 h-4 text-primary mr-2" />
              <span className="text-sm">Made with care for student wellbeing</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-muted-foreground hover:text-primary transition-colors duration-200">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="text-muted-foreground hover:text-primary transition-colors duration-200">
                  About
                </a>
              </li>
              <li>
                <a href="#support" className="text-muted-foreground hover:text-primary transition-colors duration-200">
                  Support
                </a>
              </li>
              <li>
                <a
                  href="#resources"
                  className="text-muted-foreground hover:text-primary transition-colors duration-200"
                >
                  Resources
                </a>
              </li>
              <li>
                <a href="#login" className="text-muted-foreground hover:text-primary transition-colors duration-200">
                  Login
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-foreground mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center text-muted-foreground">
                <Mail className="w-4 h-4 mr-3 text-primary" />
                <span className="text-sm">support@sahara.edu</span>
              </li>
              <li className="flex items-center text-muted-foreground">
                <Phone className="w-4 h-4 mr-3 text-primary" />
                <span className="text-sm">Crisis Line: 988</span>
              </li>
              <li className="flex items-center text-muted-foreground">
                <MapPin className="w-4 h-4 mr-3 text-primary" />
                <span className="text-sm">Student Health Center</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground text-sm">
            © 2025 SAHARA. All rights reserved. |
            <a href="#" className="hover:text-primary transition-colors duration-200 ml-1">
              Privacy Policy
            </a>{" "}
            |
            <a href="#" className="hover:text-primary transition-colors duration-200 ml-1">
              Terms of Service
            </a>
          </p>
          <p className="text-muted-foreground text-xs mt-2">
            If you're in crisis, please contact emergency services or call 988 for immediate support.
          </p>
        </div>
      </div>
    </footer>
  )
}
