import { Link } from 'react-router-dom';
import { useSound } from '@/contexts/SoundContext';
import { Heart, Mail, MessageCircle } from 'lucide-react';
import logoImage from '@/assets/logo-treasure.jpg';

export function Footer() {
  const { playSound } = useSound();

  const openWhatsApp = () => {
    playSound('click');
    const message = encodeURIComponent('Hello! I have a question about Treasure & Friends.');
    window.open(`https://wa.me/233245168718?text=${message}`, '_blank');
  };

  return (
    <footer className="bg-card border-t-4 border-primary mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-4" onClick={() => playSound('click')}>
              <img 
                src={logoImage} 
                alt="Treasure & Friends Logo" 
                className="h-12 w-12 rounded-full object-cover border-2 border-primary"
              />
              <span className="font-fredoka text-xl text-gradient-primary">
                Treasure & Friends
              </span>
            </Link>
            <p className="font-nunito text-muted-foreground text-sm">
              Helping children discover the wonderful world of the Bible through fun stories, 
              games, and interactive lessons.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-fredoka text-lg text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: 'Home', href: '/' },
                { label: 'About', href: '/about' },
                { label: 'Stories', href: '/stories' },
                { label: 'Games', href: '/games' },
              ].map((link) => (
                <li key={link.href}>
                  <Link 
                    to={link.href} 
                    className="font-nunito text-muted-foreground hover:text-primary transition-colors"
                    onClick={() => playSound('click')}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-fredoka text-lg text-foreground mb-4">Support</h4>
            <ul className="space-y-2">
              {[
                { label: 'FAQ', href: '/faq' },
                { label: 'Contact', href: '/contact' },
                { label: 'Parent Guide', href: '/parent' },
              ].map((link) => (
                <li key={link.href}>
                  <Link 
                    to={link.href} 
                    className="font-nunito text-muted-foreground hover:text-primary transition-colors"
                    onClick={() => playSound('click')}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-fredoka text-lg text-foreground mb-4">Contact Us</h4>
            <div className="space-y-3">
              <button 
                onClick={openWhatsApp}
                className="flex items-center gap-2 font-nunito text-muted-foreground hover:text-treasure-green transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                +233 245 168 718
              </button>
              <a 
                href="mailto:msoftghana@gmail.com"
                className="flex items-center gap-2 font-nunito text-muted-foreground hover:text-treasure-blue transition-colors"
                onClick={() => playSound('click')}
              >
                <Mail className="h-4 w-4" />
                msoftghana@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="font-nunito text-sm text-muted-foreground flex items-center justify-center gap-1">
            Made with <Heart className="h-4 w-4 text-treasure-red fill-treasure-red" /> by MSoft Ghana
          </p>
          <p className="font-nunito text-xs text-muted-foreground mt-2">
            © {new Date().getFullYear()} Treasure & Friends. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
