import { useSound } from '@/contexts/SoundContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Heart, BookOpen, Gamepad2, Users, Star, Shield, Award, Target } from 'lucide-react';

const values = [
  {
    icon: Heart,
    title: 'Love for God',
    description: 'We believe in teaching children to love God with all their heart, soul, and mind.',
    color: 'bg-treasure-red',
  },
  {
    icon: BookOpen,
    title: 'Biblical Foundation',
    description: 'All our content is based on the timeless truths of the Holy Bible.',
    color: 'bg-treasure-blue',
  },
  {
    icon: Gamepad2,
    title: 'Fun Learning',
    description: 'We make learning about God exciting through games, stories, and interactive content.',
    color: 'bg-treasure-green',
  },
  {
    icon: Shield,
    title: 'Safe Environment',
    description: 'A secure, ad-free platform where children can explore faith safely.',
    color: 'bg-treasure-purple',
  },
];

const features = [
  { icon: BookOpen, text: 'Animated Bible Stories with narration and subtitles' },
  { icon: Gamepad2, text: 'Fun quizzes and mini-games to reinforce learning' },
  { icon: Award, text: 'Badges, coins, and rewards for achievements' },
  { icon: Target, text: 'Progress tracking for students and parents' },
  { icon: Users, text: 'Parent dashboard for monitoring and content control' },
  { icon: Star, text: 'Daily Bible verses with visuals' },
];

export default function About() {
  const { playSound } = useSound();

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-5xl">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-fredoka text-gradient-primary mb-6">
            About Treasure & Friends
          </h1>
          <p className="text-xl font-nunito text-muted-foreground max-w-3xl mx-auto">
            We're on a mission to help children aged 1-12 discover the wonderful world of the Bible 
            through engaging, interactive, and fun learning experiences!
          </p>
        </section>

        {/* Mission Section */}
        <section className="mb-16">
          <Card className="border-4 border-primary/30 shadow-playful overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="w-32 h-32 bg-gradient-hero rounded-full flex items-center justify-center animate-float">
                  <Star className="h-16 w-16 text-primary-foreground" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-3xl font-fredoka text-foreground mb-4">Our Mission</h2>
                  <p className="text-lg font-nunito text-muted-foreground">
                    To create an engaging, interactive Bible learning platform for children that makes 
                    learning about God's Word fun, memorable, and life-changing. We believe every child 
                    deserves to know the love of God and the stories of the Bible in a way they can 
                    understand and enjoy.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Our Values */}
        <section className="mb-16">
          <h2 className="text-3xl font-fredoka text-center text-foreground mb-8">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <Card 
                key={value.title}
                className="border-4 border-primary/30 shadow-playful hover:shadow-card-hover hover:-translate-y-2 transition-all animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6 flex items-start gap-4">
                  <div className={`${value.color} w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <value.icon className="h-7 w-7 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-fredoka text-xl text-foreground mb-2">{value.title}</h3>
                    <p className="font-nunito text-muted-foreground">{value.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="mb-16">
          <h2 className="text-3xl font-fredoka text-center text-foreground mb-8">What We Offer</h2>
          <Card className="border-4 border-primary/30 shadow-playful">
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-3 p-4 bg-muted rounded-xl animate-slide-up"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <feature.icon className="h-6 w-6 text-primary flex-shrink-0" />
                    <span className="font-nunito font-semibold text-foreground">{feature.text}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* CTA Section */}
        <section className="text-center">
          <Card className="border-4 border-primary/30 shadow-playful bg-gradient-hero">
            <CardContent className="p-12">
              <h2 className="text-3xl font-fredoka text-primary-foreground mb-4">
                Ready to Start the Adventure?
              </h2>
              <p className="text-xl font-nunito text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
                Join thousands of families who are discovering the Bible together!
              </p>
              <Link to="/auth">
                <Button 
                  variant="secondary" 
                  size="xl"
                  onClick={() => playSound('click')}
                  className="bg-card text-foreground hover:bg-card/90"
                >
                  Get Started Now
                </Button>
              </Link>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
