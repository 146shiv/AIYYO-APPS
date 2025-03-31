import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed w-full bg-dark-deeper/90 backdrop-blur-md z-50 border-b border-accent-purple/20">
      <div className="absolute inset-0 bg-gradient-glow opacity-30"></div>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative" aria-label="Global">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <span style={{ fontSize: '30px', fontWeight: 'bold', background: 'linear-gradient(135deg, #6C63FF, #00D4FF)', WebkitBackgroundClip: 'text', color: 'transparent' }}>AIYO APPS</span>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <button
              type="button"
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-300 hover:text-primary-neon transition-colors"
              onClick={() => setMobileMenuOpen(true)}
            >
              <span className="sr-only">Open main menu</span>
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          {/* Desktop navigation */}
          <div className="hidden lg:flex lg:gap-x-12">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`text-sm font-semibold leading-6 transition-all relative group ${
                  location.pathname === item.href
                    ? 'text-primary-neon shadow-neon-text'
                    : 'text-gray-300 hover:text-primary-light'
                }`}
              >
                {item.name}
                <span className={`absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-purple transform origin-left transition-all scale-x-0 group-hover:scale-x-100 ${
                  location.pathname === item.href ? 'scale-x-100' : ''
                }`}></span>
                <span className={`absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-purple blur-sm transform origin-left transition-all scale-x-0 group-hover:scale-x-100 ${
                  location.pathname === item.href ? 'scale-x-100' : ''
                }`}></span>
              </Link>
            ))}
          </div>

          {/* Contact button */}
          <div className="hidden lg:flex lg:flex-1 lg:justify-end">
            <Link
              to="/contact"
              className="relative inline-flex items-center px-4 py-2 rounded-lg overflow-hidden group bg-gradient-primary shadow-neon hover:shadow-neon-strong transition-all"
            >
              <span className="relative text-sm font-semibold text-white">
                Get Started
              </span>
              <span className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-50 transition-opacity"></span>
              <span className="absolute inset-0 rounded-lg bg-gradient-glow opacity-0 group-hover:opacity-100 blur-xl transition-opacity"></span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <motion.div
        className="lg:hidden"
        initial={false}
        animate={mobileMenuOpen ? 'open' : 'closed'}
        variants={{
          open: { opacity: 1, height: 'auto' },
          closed: { opacity: 0, height: 0 },
        }}
        transition={{ duration: 0.2 }}
      >
        <div className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm" />
        <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-dark-deeper/95 px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-accent-purple/20">
          <div className="flex items-center justify-between">
            <span style={{ fontSize: '30px', fontWeight: 'bold', background: 'linear-gradient(135deg, #6C63FF, #00D4FF)', WebkitBackgroundClip: 'text', color: 'transparent' }}>AIYO APPS</span>
            <button
              type="button"
              className="-m-2.5 rounded-md p-2.5 text-gray-300 hover:text-primary-neon transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="sr-only">Close menu</span>
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-6 flow-root">
            <div className="-my-6 divide-y divide-accent-purple/10">
              <div className="space-y-2 py-6">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 transition-all relative group ${
                      location.pathname === item.href
                        ? 'text-primary-neon bg-accent-purple/10 shadow-neon'
                        : 'text-gray-300 hover:bg-accent-purple/5 hover:text-primary-light'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
              <div className="py-6">
                <Link
                  to="/contact"
                  className="block w-full rounded-lg bg-gradient-primary px-4 py-2 text-center text-sm font-semibold text-white shadow-neon hover:shadow-neon-strong transition-all"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </header>
  );
} 