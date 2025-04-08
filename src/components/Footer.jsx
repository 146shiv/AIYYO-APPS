import React from 'react';
import { Link } from 'react-router-dom';
import { FacebookIcon, Twitter, InstagramIcon, Linkedin, Mail, Phone, MapPin,Github } from 'react-icons';

const navigation = {
  main: [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ],
  social: [
    { name: 'Facebook', href: 'https://www.facebook.com/aiyoapps/', icon: FacebookIcon },
    { name: 'Twitter', href: 'https://www.x.com/AiyoApps', icon: Twitter },
    { name: 'Instagram', href: 'https://www.instagram.com/aiyoapps/', icon: InstagramIcon },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/aiyoapps/', icon: Linkedin },
    {name: 'Github', href: 'https://github.com/Aiyoapps', icon: Github}

  ],
};

export function Footer() {
  return (
    <footer className="bg-dark-deeper relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-glow opacity-10"></div>

      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          {/* Logo and description */}
          <div className="space-y-8">
            <span style={{ fontSize: '50px', fontWeight: 'bold', color: '#FFFFFF' }}>AIYO APPS</span>
            <p className="text-sm leading-6 text-gray-300 mt-8">
              We specialize in creating exceptional mobile, web, and desktop applications 
              that help businesses thrive in the digital age.
            </p>
            <div className="flex space-x-6">
              {navigation.social.map((item) => (
                <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary-neon transition-colors"
              >
                <span className="sr-only">{item.name}</span>
               
                <item.icon size={24} />

              </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div>
              <h3 className="text-sm font-semibold leading-6 text-primary-neon">Navigation</h3>
              <ul role="list" className="mt-6 space-y-4">
                {navigation.main.map((item) => (
                  <li key={item.name}>
                    <Link 
                      to={item.href} 
                      className="text-sm leading-6 text-gray-300 hover:text-primary-light transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold leading-6 text-primary-neon">Contact</h3>
              <ul role="list" className="mt-6 space-y-4">
                <li>
                  <a href="mailto:contact@aiyoapps.com" className="text-sm leading-6 text-gray-300 hover:text-primary-light transition-colors flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    contact@aiyoapps.com
                  </a>
                </li>
                <li>
                  <a href="tel:+1234567890" className="text-sm leading-6 text-gray-300 hover:text-primary-light transition-colors flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    +1 (234) 567-890
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm leading-6 text-gray-300 hover:text-primary-light transition-colors flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    123 Tech Street, Digital City
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-16 border-t border-accent-purple/10 pt-8 sm:mt-20 lg:mt-24">
          <p className="text-xs leading-5 text-gray-400">
            &copy; {new Date().getFullYear()} AIYO APPS. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
} 