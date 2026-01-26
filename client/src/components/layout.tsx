import { Link, useLocation } from "wouter";
import { Menu, X, Phone, User, LogOut } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/fleet", label: "Our Fleet" },
    { href: "/locations", label: "Locations" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Top Bar */}
      <div className="bg-foreground text-white py-2 px-4 text-xs md:text-sm hidden md:block">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex gap-6">
            <span>📞 24/7 Support: +1 (800) 555-0123</span>
            <span>✉️ concierge@prestigewheels.com</span>
          </div>
          <div className="flex gap-4">
            <Link href="/dashboard" className="hover:text-accent transition-colors">My Bookings</Link>
            <span className="opacity-50">|</span>
            <Link href="/login" className="hover:text-accent transition-colors">Sign In</Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/40">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-display font-bold text-xl">P</div>
              <span className="font-display font-bold text-xl md:text-2xl text-primary tracking-tight">
                Prestige<span className="text-foreground">Wheels</span>
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <span className={`text-sm font-medium transition-colors hover:text-primary cursor-pointer ${
                  location === link.href ? "text-primary font-bold" : "text-muted-foreground"
                }`}>
                  {link.label}
                </span>
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/fleet">
              <Button className="font-semibold bg-accent hover:bg-accent/90 text-white shadow-lg hover:shadow-xl transition-all">
                Book a Car
              </Button>
            </Link>
          </div>

          {/* Mobile Nav */}
          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <nav className="flex flex-col gap-6 mt-10">
                  {navLinks.map((link) => (
                    <Link key={link.href} href={link.href} onClick={() => setIsMobileMenuOpen(false)}>
                      <span className="text-lg font-medium hover:text-primary block py-2 border-b border-border/50">
                        {link.label}
                      </span>
                    </Link>
                  ))}
                  <div className="flex flex-col gap-4 mt-4">
                    <Link href="/fleet" onClick={() => setIsMobileMenuOpen(false)}>
                      <Button className="w-full bg-accent hover:bg-accent/90">Book Now</Button>
                    </Link>
                    <Link href="/dashboard" onClick={() => setIsMobileMenuOpen(false)}>
                       <Button variant="outline" className="w-full">My Dashboard</Button>
                    </Link>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-foreground text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center text-white font-display font-bold">P</div>
                <span className="font-display font-bold text-xl text-white">PrestigeWheels</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Providing the world's finest vehicles for unmatched driving experiences. 
                Premium service, guaranteed availability, and pristine condition.
              </p>
              <div className="flex gap-4">
                {/* Social placeholders */}
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer">X</div>
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer">in</div>
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer">fb</div>
              </div>
            </div>

            <div>
              <h3 className="font-display font-bold text-lg mb-6">Company</h3>
              <ul className="space-y-4 text-gray-400 text-sm">
                <li><Link href="/about"><span className="hover:text-white transition-colors cursor-pointer">About Us</span></Link></li>
                <li><Link href="/careers"><span className="hover:text-white transition-colors cursor-pointer">Careers</span></Link></li>
                <li><Link href="/blog"><span className="hover:text-white transition-colors cursor-pointer">Blog</span></Link></li>
                <li><Link href="/press"><span className="hover:text-white transition-colors cursor-pointer">Press</span></Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-display font-bold text-lg mb-6">Support</h3>
              <ul className="space-y-4 text-gray-400 text-sm">
                <li><Link href="/faq"><span className="hover:text-white transition-colors cursor-pointer">Help Center</span></Link></li>
                <li><Link href="/terms"><span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span></Link></li>
                <li><Link href="/privacy"><span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span></Link></li>
                <li><Link href="/contact"><span className="hover:text-white transition-colors cursor-pointer">Contact Support</span></Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-display font-bold text-lg mb-6">Newsletter</h3>
              <p className="text-gray-400 text-sm mb-4">Subscribe to get special offers and updates.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="bg-white/5 border border-white/10 rounded px-4 py-2 text-sm w-full focus:outline-none focus:border-primary text-white"
                />
                <Button size="sm" className="bg-primary hover:bg-primary/90">Go</Button>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 mt-16 pt-8 text-center text-gray-500 text-sm">
            © 2024 Prestige Wheels Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
