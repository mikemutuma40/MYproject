import { useAuth } from '@/contexts/AuthContext';
import { useSound } from '@/contexts/SoundContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Navigate } from 'react-router-dom';
import { Users, BookOpen, Trophy, Bell, Settings, Shield, BarChart3, Eye } from 'lucide-react';

// Mock children data for parent Efua
const children = [
  {
    id: '2',
    name: 'Price Yeboah',
    completedLessons: 1,
    totalLessons: 7,
    badges: 2,
    coins: 150,
    quizAverage: 85,
    lastActive: 'Today',
  },
  {
    id: '3',
    name: 'Janice Serwaah',
    completedLessons: 2,
    totalLessons: 7,
    badges: 3,
    coins: 280,
    quizAverage: 92,
    lastActive: 'Yesterday',
  },
  {
    id: '4',
    name: 'Naan Yaw',
    completedLessons: 4,
    totalLessons: 7,
    badges: 4,
    coins: 450,
    quizAverage: 88,
    lastActive: '2 hours ago',
  },
];

const parentFeatures = [
  {
    icon: Users,
    title: 'Child Profile Management',
    description: 'Create and manage profiles for each child, making it easier to monitor progress.',
    color: 'bg-treasure-blue',
  },
  {
    icon: BarChart3,
    title: 'Progress Monitoring',
    description: "View the child's completed lessons, quiz scores, badges, and overall activity.",
    color: 'bg-treasure-green',
  },
  {
    icon: Shield,
    title: 'Content Access Control',
    description: 'Control access to specific lessons, videos, quizzes, and stories for the child.',
    color: 'bg-treasure-purple',
  },
  {
    icon: Eye,
    title: 'Activity Reports',
    description: "Receive reports on the child's progress, including lesson completion and quiz performance.",
    color: 'bg-treasure-orange',
  },
  {
    icon: Bell,
    title: 'Notifications',
    description: 'Get alerts for new content, updates, or other important changes to the platform.',
    color: 'bg-treasure-yellow',
  },
  {
    icon: Settings,
    title: 'Settings & Preferences',
    description: 'Customize learning preferences and notification settings for your children.',
    color: 'bg-treasure-red',
  },
];

export default function Parent() {
  const { user, isAuthenticated } = useAuth();
  const { playSound } = useSound();

  if (!isAuthenticated) {
    return <Navigate to="/auth" />;
  }

  if (user?.role !== 'parent') {
    return (
      <div className="min-h-screen py-16 px-4">
        <div className="container mx-auto max-w-2xl text-center">
          <Card className="border-4 border-destructive/30 shadow-playful">
            <CardContent className="py-12">
              <Shield className="h-16 w-16 mx-auto text-destructive mb-4" />
              <h1 className="text-2xl font-fredoka text-foreground mb-2">Access Restricted</h1>
              <p className="font-nunito text-muted-foreground">
                This page is only accessible to parent accounts.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto">
        <h1 className="text-4xl font-fredoka text-center text-gradient-primary mb-2">
          Parent Dashboard
        </h1>
        <p className="text-xl font-nunito text-center text-muted-foreground mb-12">
          Welcome back, {user.name}! Monitor your children's learning journey 👨‍👩‍👧‍👦
        </p>

        {/* Children Overview */}
        <section className="mb-12">
          <h2 className="text-2xl font-fredoka text-foreground mb-6 flex items-center gap-2">
            <Users className="h-6 w-6 text-primary" />
            Your Children
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {children.map((child, index) => (
              <Card 
                key={child.id}
                className="border-4 border-primary/30 shadow-playful hover:shadow-card-hover transition-all animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="font-fredoka text-xl">{child.name}</CardTitle>
                    <span className="text-sm font-nunito text-muted-foreground">
                      {child.lastActive}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Progress */}
                  <div>
                    <div className="flex justify-between text-sm font-nunito mb-1">
                      <span>Lessons Completed</span>
                      <span className="font-bold">{child.completedLessons}/{child.totalLessons}</span>
                    </div>
                    <Progress 
                      value={(child.completedLessons / child.totalLessons) * 100} 
                      className="h-3"
                    />
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="bg-muted rounded-lg p-2">
                      <Trophy className="h-5 w-5 mx-auto text-treasure-yellow mb-1" />
                      <p className="font-fredoka text-lg">{child.badges}</p>
                      <p className="text-xs font-nunito text-muted-foreground">Badges</p>
                    </div>
                    <div className="bg-muted rounded-lg p-2">
                      <span className="text-xl">🪙</span>
                      <p className="font-fredoka text-lg">{child.coins}</p>
                      <p className="text-xs font-nunito text-muted-foreground">Coins</p>
                    </div>
                    <div className="bg-muted rounded-lg p-2">
                      <BookOpen className="h-5 w-5 mx-auto text-treasure-blue mb-1" />
                      <p className="font-fredoka text-lg">{child.quizAverage}%</p>
                      <p className="text-xs font-nunito text-muted-foreground">Avg Score</p>
                    </div>
                  </div>

                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => playSound('click')}
                  >
                    View Detailed Report
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Parent Features */}
        <section>
          <h2 className="text-2xl font-fredoka text-foreground mb-6 flex items-center gap-2">
            <Settings className="h-6 w-6 text-primary" />
            Parent Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {parentFeatures.map((feature, index) => (
              <Card 
                key={feature.title}
                className="border-4 border-primary/30 shadow-playful hover:shadow-card-hover hover:-translate-y-2 transition-all cursor-pointer animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => playSound('click')}
              >
                <CardContent className="pt-6">
                  <div className={`${feature.color} w-14 h-14 rounded-xl flex items-center justify-center mb-4`}>
                    <feature.icon className="h-7 w-7 text-primary-foreground" />
                  </div>
                  <h3 className="font-fredoka text-lg text-foreground mb-2">{feature.title}</h3>
                  <p className="font-nunito text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
