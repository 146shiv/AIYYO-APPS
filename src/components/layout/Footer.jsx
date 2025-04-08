import { Link } from 'react-router-dom';
import { Github, Linkedin, Twitter, Instagram, Facebook, Youtube} from 'lucide-react';


const navigation = {
  main: [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ],
  services: [
    { name: 'Mobile Development', href: '/services#mobile' },
    { name: 'Web Development', href: '/services#web' },
    { name: 'Desktop Apps', href: '/services#desktop' },
    { name: 'Custom Software', href: '/services#custom' },
  ],
  social: [
    { name: 'GitHub', href: 'https://github.com/Aiyoapps', icon: Github },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/aiyoapps/', icon: Linkedin },
    { name: 'Twitter', href: 'https://x.com/AiyoApps', icon: Twitter },
    { name: 'Instagram', href: 'https://www.instagram.com/aiyoapps/', icon: Instagram },
    { name: 'Facebook', href: ' https://www.facebook.com/aiyoapps/', icon: Facebook },
    { name: 'Youtube', href: 'https://www.youtube.com/@AIYOAPPS', icon: Youtube },
    
    
    
    
  ],
};

export function Footer() {
  return (
    <footer className="bg-dark-deeper relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-glow opacity-10"></div>
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <span style={{ fontSize: '50px', fontWeight: 'bold', color: '#FFFFFF' }}>AIYO APPS</span>
            <p className="mt-8 text-sm text-gray-300 max-w-md">
              Transforming ideas into digital reality. We specialize in mobile, web, and desktop application development for businesses worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-primary-neon tracking-wider uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-4">
              {navigation.main.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className="text-sm text-gray-300 hover:text-primary-light transition-colors duration-200"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold text-primary-neon tracking-wider uppercase">
              Services
            </h3>
            <ul className="mt-4 space-y-4">
              {navigation.services.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className="text-sm text-gray-300 hover:text-primary-light transition-colors duration-200"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 pt-8 border-t border-accent-purple/10">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-400">
              © {new Date().getFullYear()} AIYO APPS. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              {navigation.social.map((item) => {
                const Icon = item.icon;
                // console.log(item.href);
                
                
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className="text-gray-400 hover:text-primary-neon transition-colors duration-200 relative z-10"
                    target="_blank"
                    rel="noopener noreferrer"
                    // onClick={(e) => {
                    //   console.log("Clicked Link:", item.href);
                    // }}
                  >
                    <Icon className="h-6 w-6 cursor-pointer" aria-hidden="true" />
                    
                  </a>
                  
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
