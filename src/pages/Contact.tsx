import { useState } from 'react';
import { useSound } from '@/contexts/SoundContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Mail, Phone, MessageCircle, Send, MapPin } from 'lucide-react';

export default function Contact() {
  const { playSound } = useSound();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playSound('correct');
    toast.success('Message sent! We\'ll get back to you soon. 📧');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const openWhatsApp = () => {
    playSound('click');
    const message = encodeURIComponent('Hello! I have a question about Treasure & Friends.');
    window.open(`https://wa.me/233245168718?text=${message}`, '_blank');
  };

  const sendEmail = () => {
    playSound('click');
    window.location.href = 'mailto:msoftghana@gmail.com?subject=Inquiry about Treasure & Friends';
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-fredoka text-gradient-primary mb-4">
            Contact Us
          </h1>
          <p className="text-xl font-nunito text-muted-foreground">
            We'd love to hear from you! Get in touch with us 💬
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Methods */}
          <div className="space-y-6">
            {/* WhatsApp */}
            <Card 
              className="border-4 border-treasure-green/50 shadow-playful hover:shadow-card-hover hover:-translate-y-2 transition-all cursor-pointer"
              onClick={openWhatsApp}
            >
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-16 h-16 bg-treasure-green rounded-xl flex items-center justify-center">
                  <MessageCircle className="h-8 w-8 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-fredoka text-xl text-foreground">WhatsApp</h3>
                  <p className="font-nunito text-muted-foreground">+233 245 168 718</p>
                  <p className="font-nunito text-sm text-accent">Click to chat directly!</p>
                </div>
              </CardContent>
            </Card>

            {/* Email */}
            <Card 
              className="border-4 border-treasure-blue/50 shadow-playful hover:shadow-card-hover hover:-translate-y-2 transition-all cursor-pointer"
              onClick={sendEmail}
            >
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-16 h-16 bg-treasure-blue rounded-xl flex items-center justify-center">
                  <Mail className="h-8 w-8 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-fredoka text-xl text-foreground">Email</h3>
                  <p className="font-nunito text-muted-foreground">msoftghana@gmail.com</p>
                  <p className="font-nunito text-sm text-accent">Click to send an email!</p>
                </div>
              </CardContent>
            </Card>

            {/* Address */}
            <Card className="border-4 border-treasure-orange/50 shadow-playful">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-16 h-16 bg-treasure-orange rounded-xl flex items-center justify-center">
                  <MapPin className="h-8 w-8 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-fredoka text-xl text-foreground">Location</h3>
                  <p className="font-nunito text-muted-foreground">Ghana, West Africa</p>
                  <p className="font-nunito text-sm text-muted-foreground">Serving children worldwide!</p>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                variant="hero" 
                size="lg" 
                className="flex-1"
                onClick={openWhatsApp}
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Chat on WhatsApp
              </Button>
              <Button 
                variant="game" 
                size="lg" 
                className="flex-1"
                onClick={sendEmail}
              >
                <Mail className="mr-2 h-5 w-5" />
                Send Email
              </Button>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="border-4 border-primary/30 shadow-playful">
            <CardHeader>
              <CardTitle className="font-fredoka text-2xl text-foreground flex items-center gap-2">
                <Send className="h-6 w-6 text-primary" />
                Send us a Message
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="font-nunito font-semibold">
                    Your Name
                  </Label>
                  <Input
                    id="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="border-2 border-border focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="font-nunito font-semibold">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="border-2 border-border focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject" className="font-nunito font-semibold">
                    Subject
                  </Label>
                  <Input
                    id="subject"
                    placeholder="How can we help?"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    required
                    className="border-2 border-border focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="font-nunito font-semibold">
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Type your message here..."
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    className="border-2 border-border focus:border-primary resize-none"
                  />
                </div>

                <Button type="submit" variant="hero" size="lg" className="w-full">
                  <Send className="mr-2 h-5 w-5" />
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
