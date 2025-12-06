import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useSound } from '@/contexts/SoundContext';
import { Button } from '@/components/ui/button';
import { BookOpen, Gamepad2, Users, Star, Heart, Trophy } from 'lucide-react';

const features = [
  {
    icon: BookOpen,
    title: 'Bible Stories',
    description: 'Animated stories from the Bible that bring scripture to life!',
    color: 'bg-treasure-orange',
    link: '/stories',
  },
  {
    icon: Gamepad2,
    title: 'Fun Games',
    description: 'Learn while playing exciting Bible trivia games!',
    color: 'bg-treasure-blue',
    link: '/games',
  },
  {
    icon: Trophy,
    title: 'Earn Rewards',
    description: 'Collect badges and coins as you learn God\'s Word!',
    color: 'bg-treasure-yellow',
    link: '/games',
  },
  {
    icon: Users,
    title: 'Parent Dashboard',
    description: 'Parents can track progress and manage content!',
    color: 'bg-treasure-purple',
    link: '/parent',
  },
];

export default function Index() {
  const { isAuthenticated, user } = useAuth();
  const { playSound } = useSound();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 md:py-24">
        <div className="absolute inset-0 bg-gradient-hero opacity-10" />
        <div className="container mx-auto px-4 relative">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-fredoka text-gradient-primary mb-6 animate-scale-in">
              Welcome to Treasure & Friends!
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-nunito mb-8 animate-slide-up">
              Discover the wonderful world of the Bible through fun stories, exciting games, and interactive lessons designed just for kids!
            </p>
            
            {isAuthenticated ? (
              <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <p className="text-2xl font-fredoka text-primary mb-4">
                  Ready to continue your adventure, {user?.name}? 🎉
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/games">
                    <Button 
                      variant="hero" 
                      size="xl"
                      onClick={() => playSound('click')}
                      className="w-full sm:w-auto"
                    >
                      <Gamepad2 className="mr-2 h-6 w-6" />
                      Continue Learning
                    </Button>
                  </Link>
                  <Link to="/stories">
                    <Button 
                      variant="game" 
                      size="xl"
                      onClick={() => playSound('click')}
                      className="w-full sm:w-auto"
                    >
                      <BookOpen className="mr-2 h-6 w-6" />
                      Read Stories
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <Link to="/auth">
                  <Button 
                    variant="hero" 
                    size="xl"
                    onClick={() => playSound('click')}
                    className="w-full sm:w-auto"
                  >
                    <Star className="mr-2 h-6 w-6" />
                    Start Your Adventure!
                  </Button>
                </Link>
                <Link to="/about">
                  <Button 
                    variant="outline" 
                    size="xl"
                    onClick={() => playSound('click')}
                    className="w-full sm:w-auto"
                  >
                    <Heart className="mr-2 h-6 w-6" />
                    Learn More
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-treasure-yellow/30 rounded-full animate-float" />
        <div className="absolute bottom-10 right-10 w-16 h-16 bg-treasure-blue/30 rounded-full animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 right-20 w-12 h-12 bg-treasure-green/30 rounded-full animate-float" style={{ animationDelay: '2s' }} />
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-fredoka text-center text-foreground mb-12">
            What You Can Do Here!
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Link 
                key={feature.title} 
                to={feature.link}
                onClick={() => playSound('click')}
                className="group"
              >
                <div 
                  className="bg-card rounded-2xl p-6 shadow-playful hover:shadow-card-hover transition-all hover:-translate-y-2 h-full animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`${feature.color} w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <feature.icon className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="font-fredoka text-xl text-foreground mb-2">{feature.title}</h3>
                  <p className="font-nunito text-muted-foreground">{feature.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Verse Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-hero rounded-3xl p-8 md:p-12 text-center shadow-playful">
            <h2 className="text-2xl md:text-3xl font-fredoka text-primary-foreground mb-4">
              ✨ Today's Bible Verse ✨
            </h2>
            <blockquote className="text-xl md:text-2xl font-nunito text-primary-foreground/90 italic mb-4">
              "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life."
            </blockquote>
            <p className="font-fredoka text-primary-foreground text-lg">— John 3:16</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!isAuthenticated && (
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-fredoka text-foreground mb-6">
              Ready to Start Learning?
            </h2>
            <p className="text-xl font-nunito text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of kids who are discovering the Bible in a fun and exciting way!
            </p>
            <Link to="/auth">
              <Button 
                variant="hero" 
                size="xl"
                onClick={() => playSound('click')}
              >
                <Star className="mr-2 h-6 w-6" />
                Sign Up Now - It's Free!
              </Button>
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
