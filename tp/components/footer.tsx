import Link from "next/link"
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold">✈</span>
              </div>
              <span className="font-bold text-lg">Wanderlust</span>
            </div>
            <p className="text-background/70">
              Your trusted companion for discovering and booking unforgettable travel experiences worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-background/70">
              <li>
                <Link href="/destinations" className="hover:text-background transition">
                  Destinations
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-background transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-background transition">
                  Travel Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-background transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-background/70">
              <li>
                <Link href="/help" className="hover:text-background transition">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-background transition">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-background transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-background transition">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-bold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="text-background/70 hover:text-background transition">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-background/70 hover:text-background transition">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-background/70 hover:text-background transition">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-background/70 hover:text-background transition">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-background/20 pt-8 text-center text-background/70">
          <p>&copy; 2025 Wanderlust. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
