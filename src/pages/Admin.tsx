import { useState, FC } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, Users, BookOpen, Gamepad2, BarChart3, Bell, 
  Settings, Plus, Edit, Trash2, Search, Filter
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/AuthContext';
import { useSound } from '@/contexts/SoundContext';
import { toast } from '@/hooks/use-toast';

const Admin: FC = () => {
  const { user, isAuthenticated, getAllUsers } = useAuth();
  const { playSound } = useSound();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');

  if (!isAuthenticated) {
    return <Navigate to="/auth" />;
  }

  if (user?.role !== 'admin') {
    return (
      <div className="min-h-screen py-16 px-4">
        <div className="container mx-auto max-w-2xl text-center">
          <div className="border-4 border-destructive/30 shadow-playful bg-card p-8 rounded-2xl">
            <div className="py-12">
              <h1 className="text-2xl font-fredoka text-foreground mb-2">Access Restricted</h1>
              <p className="font-nunito text-muted-foreground">This page is only accessible to administrators.</p>
              <div className="mt-6">
                <Button variant="primary" onClick={() => navigate('/')}>Go Home</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const allUsers = getAllUsers();
  const students = allUsers.filter(u => u.role === 'student');
  const parents = allUsers.filter(u => u.role === 'parent');

  const sidebarItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'users', icon: Users, label: 'User Management' },
    { id: 'content', icon: BookOpen, label: 'Content Management' },
    { id: 'quizzes', icon: Gamepad2, label: 'Quiz Builder' },
    { id: 'reports', icon: BarChart3, label: 'Reports & Analytics' },
    { id: 'notifications', icon: Bell, label: 'Notifications' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  const stats = [
    { label: 'Total Students', value: students.length, color: 'bg-treasure-blue', icon: Users },
    { label: 'Total Parents', value: parents.length, color: 'bg-treasure-green', icon: Users },
    { label: 'Bible Stories', value: 6, color: 'bg-treasure-purple', icon: BookOpen },
    { label: 'Quiz Levels', value: 15, color: 'bg-treasure-orange', icon: Gamepad2 },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'users':
        return (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-fredoka text-foreground">User Management</h2>
              <Button variant="primary" onClick={() => {
                playSound('click');
                toast({ title: 'Coming Soon', description: 'Add user feature will be available soon!' });
              }}>
                <Plus className="h-4 w-4 mr-2" />
                Add User
              </Button>
            </div>

            <div className="flex gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search users..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </div>

            <div className="bg-card rounded-2xl shadow-card overflow-hidden">
              <table className="w-full">
                <thead className="bg-muted">
                  <tr>
                    <th className="text-left p-4 font-bold text-foreground">Name</th>
                    <th className="text-left p-4 font-bold text-foreground">Email</th>
                    <th className="text-left p-4 font-bold text-foreground">Role</th>
                    <th className="text-left p-4 font-bold text-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {allUsers
                    .filter(u => u.name.toLowerCase().includes(searchQuery.toLowerCase()))
                    .map((u) => (
                      <tr key={u.id} className="border-t border-border hover:bg-muted/50">
                        <td className="p-4">{u.name}</td>
                        <td className="p-4 text-muted-foreground">{u.email}</td>
                        <td className="p-4">
                          <span className={`
                            px-3 py-1 rounded-full text-xs font-bold
                            ${u.role === 'admin' ? 'bg-treasure-red/20 text-treasure-red' : ''}
                            ${u.role === 'parent' ? 'bg-treasure-blue/20 text-treasure-blue' : ''}
                            ${u.role === 'student' ? 'bg-treasure-green/20 text-treasure-green' : ''}
                          `}>
                            {u.role}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm" onClick={() => playSound('click')}>
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => playSound('click')}>
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'content':
        return (
          <div>
            <h2 className="text-2xl font-fredoka text-foreground mb-6">Content Management</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {['Bible Stories', 'Quizzes', 'Daily Verses', 'Announcements'].map((content) => (
                <div key={content} className="bg-card rounded-2xl shadow-card p-6">
                  <h3 className="font-fredoka text-lg text-foreground mb-4">{content}</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    Manage your {content.toLowerCase()} content here.
                  </p>
                  <Button variant="outline" onClick={() => {
                    playSound('click');
                    toast({ title: 'Coming Soon', description: `${content} management will be available soon!` });
                  }}>
                    Manage {content}
                  </Button>
                </div>
              ))}
            </div>
          </div>
        );

      case 'reports':
        return (
          <div>
            <h2 className="text-2xl font-fredoka text-foreground mb-6">Reports & Analytics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-card rounded-2xl shadow-card p-6">
                <h3 className="font-bold text-foreground mb-2">Platform Usage</h3>
                <p className="text-3xl font-fredoka text-primary">{students.length + parents.length}</p>
                <p className="text-sm text-muted-foreground">Active Users</p>
              </div>
              <div className="bg-card rounded-2xl shadow-card p-6">
                <h3 className="font-bold text-foreground mb-2">Lessons Completed</h3>
                <p className="text-3xl font-fredoka text-treasure-green">
                  {students.reduce((acc, s) => acc + (s.completedLessons?.length || 0), 0)}
                </p>
                <p className="text-sm text-muted-foreground">Total Completions</p>
              </div>
              <div className="bg-card rounded-2xl shadow-card p-6">
                <h3 className="font-bold text-foreground mb-2">Engagement</h3>
                <p className="text-3xl font-fredoka text-treasure-purple">87%</p>
                <p className="text-sm text-muted-foreground">Active Rate</p>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div>
            <h2 className="text-2xl font-fredoka text-foreground mb-6">Dashboard Overview</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat) => (
                <div key={stat.label} className="bg-card rounded-2xl shadow-card p-6">
                  <div className={`${stat.color} w-12 h-12 rounded-xl flex items-center justify-center mb-4`}>
                    <stat.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <p className="text-3xl font-fredoka text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="bg-card rounded-2xl shadow-card p-6">
              <h3 className="font-fredoka text-lg text-foreground mb-4">Recent Activity</h3>
              <div className="space-y-4">
                {students.slice(0, 3).map((student) => (
                  <div key={student.id} className="flex items-center justify-between p-4 bg-muted rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
                        {student.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-foreground">{student.name}</p>
                        <p className="text-sm text-muted-foreground">
                          Completed {student.completedLessons?.length || 0} levels
                        </p>
                      </div>
                    </div>
                    <span className="text-sm text-muted-foreground">Today</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto">
        <div className="flex-1 flex">
          <aside className="w-64 bg-card border-r border-border hidden md:block">
            <div className="p-6">
              <h2 className="font-fredoka text-xl text-primary mb-6">Admin Panel</h2>
              <nav className="space-y-2">
                {sidebarItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      playSound('click');
                      setActiveTab(item.id);
                    }}
                    className={`
                      w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                      ${activeTab === item.id
                        ? 'bg-primary text-primary-foreground'
                        : 'text-foreground hover:bg-muted'
                      }
                    `}
                  >
                    <item.icon className="h-5 w-5" />
                    <span className="font-medium">{item.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          <main className="flex-1 p-6 md:p-8 overflow-auto">
            {renderContent()}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Admin;
