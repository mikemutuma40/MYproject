import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, ChevronDown, LogOut, User, Volume2, VolumeX } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useSound } from '@/contexts/SoundContext';
import logoImage from '@/assets/logo-treasure.jpg';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Stories', href: '/stories' },
  { label: 'Games', href: '/games' },
  { label: 'Parent', href: '/parent' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
];

export function Navbar() {
  const { user, isAuthenticated, logout, getGreeting } = useAuth();
  const { isSoundEnabled, toggleSound, playSound } = useSound();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    playSound('click');
    logout();
    navigate('/');
  };

  const handleNavClick = () => {
    playSound('click');
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-card/95 backdrop-blur-md border-b-4 border-primary shadow-playful">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <Link to="/" className="flex items-center gap-3 group" onClick={() => playSound('click')}>
            <img 
              src={logoImage} 
              alt="Treasure & Friends Logo" 
              className="h-14 w-14 rounded-full object-cover border-4 border-primary shadow-lg group-hover:scale-110 transition-transform"
            />
            <span className="font-fredoka text-2xl md:text-3xl text-gradient-primary hidden sm:block">
              Treasure & Friends
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-2">
            {/* Sound Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                toggleSound();
                playSound('click');
              }}
              className="mr-2 hover:bg-primary/20"
            >
              {isSoundEnabled ? (
                <Volume2 className="h-5 w-5 text-accent" />
              ) : (
                <VolumeX className="h-5 w-5 text-muted-foreground" />
              )}
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  className="font-nunito font-bold text-foreground hover:text-primary hover:bg-primary/10 gap-1"
                >
                  Menu <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 bg-card border-2 border-primary/30">
                {navItems.map((item) => (
                  <DropdownMenuItem key={item.href} asChild>
                    <Link 
                      to={item.href} 
                      className="font-nunito font-semibold cursor-pointer hover:bg-primary/10"
                      onClick={() => playSound('click')}
                    >
                      {item.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
                {isAuthenticated && user?.role === 'admin' && (
                  <DropdownMenuItem asChild>
                    <Link to="/admin" className="font-nunito font-semibold cursor-pointer" onClick={() => playSound('click')}>
                      Admin Panel
                    </Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                {isAuthenticated ? (
                  <>
                    <DropdownMenuItem className="font-nunito text-muted-foreground">
                      <User className="mr-2 h-4 w-4" />
                      {user?.name}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleLogout} className="font-nunito font-semibold text-destructive cursor-pointer">
                      <LogOut className="mr-2 h-4 w-4" />
                      Sign Out
                    </DropdownMenuItem>
                  </>
                ) : (
                  <DropdownMenuItem asChild>
                    <Link to="/auth" className="font-nunito font-semibold cursor-pointer" onClick={() => playSound('click')}>
                      Sign In / Sign Up
                    </Link>
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Mobile Navigation */}
          <div className="lg:hidden flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleSound}
              className="hover:bg-primary/20"
            >
              {isSoundEnabled ? (
                <Volume2 className="h-5 w-5 text-accent" />
              ) : (
                <VolumeX className="h-5 w-5 text-muted-foreground" />
              )}
            </Button>

            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="hover:bg-primary/20">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent className="bg-card border-l-4 border-primary">
                <div className="flex flex-col gap-4 mt-8">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      to={item.href}
                      onClick={handleNavClick}
                      className="font-nunito font-bold text-lg py-2 px-4 rounded-lg hover:bg-primary/10 transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                    {isAuthenticated && user?.role === 'admin' && (
                      <Link to="/admin" onClick={handleNavClick} className="font-nunito font-bold text-lg py-2 px-4 rounded-lg hover:bg-primary/10 transition-colors">
                        Admin Panel
                      </Link>
                    )}
                  <div className="border-t-2 border-border my-2" />
                  {isAuthenticated ? (
                    <>
                      <div className="font-nunito text-muted-foreground px-4 flex items-center gap-2">
                        <User className="h-4 w-4" />
                        {user?.name}
                      </div>
                      <Button onClick={handleLogout} variant="destructive" className="mx-4">
                        <LogOut className="mr-2 h-4 w-4" />
                        Sign Out
                      </Button>
                    </>
                  ) : (
                    <Link to="/auth" onClick={handleNavClick}>
                      <Button className="w-full mx-4 bg-gradient-hero">
                        Sign In / Sign Up
                      </Button>
                    </Link>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Welcome Message */}
        {isAuthenticated && (
          <div className="mt-2 pt-2 border-t border-border/50">
            <p className="font-nunito text-sm md:text-base text-muted-foreground animate-slide-up">
              {getGreeting()}, <span className="font-bold text-primary">{user?.name}</span>! 
              {user?.role === 'student' && (
                <span className="ml-2">🎮 You have <span className="text-treasure-yellow font-bold">{user.coins}</span> coins!</span>
              )}
              {user?.role === 'parent' && (
                <span className="ml-2">👨‍👩‍👧‍👦 Welcome to your Parent Dashboard</span>
              )}
            </p>
          </div>
        )}
      </div>
    </nav>
  );
}
