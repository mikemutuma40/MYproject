import { useSound } from '@/contexts/SoundContext';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { HelpCircle, Mail, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const faqs = [
  {
    question: 'What age group is Treasure & Friends designed for?',
    answer: 'Treasure & Friends is designed for children aged 1 to 12 years old. Our content is carefully crafted to be age-appropriate and engaging for young learners, with simpler content for younger children and more challenging material for older kids.',
  },
  {
    question: 'Is Treasure & Friends free to use?',
    answer: 'Yes! Treasure & Friends offers a free account with access to many Bible stories, games, and quizzes. We believe every child should have access to learn about God\'s Word. Premium features may be available in the future for enhanced learning experiences.',
  },
  {
    question: 'How do the levels and progression work?',
    answer: 'Children progress through lessons sequentially. Each level must be completed before unlocking the next one. This ensures children build a solid foundation of Bible knowledge. To pass a level, children need to score at least 70% on the quiz.',
  },
  {
    question: 'Can I track my child\'s progress?',
    answer: 'Absolutely! Parents have access to a dedicated Parent Dashboard where they can view completed lessons, quiz scores, badges earned, and overall learning activity for each child profile.',
  },
  {
    question: 'What kind of content is available?',
    answer: 'We offer animated Bible stories, read-along lessons, interactive quizzes, mini learning games, daily Bible verses, and achievement badges. All content is based on Biblical teachings and designed to be fun and educational.',
  },
  {
    question: 'Is the platform safe for children?',
    answer: 'Yes! Safety is our top priority. Treasure & Friends is an ad-free environment with no external links to inappropriate content. Parents can also control which content their children can access.',
  },
  {
    question: 'How do badges and coins work?',
    answer: 'Children earn badges for completing milestones like finishing their first lesson, achieving perfect quiz scores, or reading multiple stories. Coins are earned through quizzes and games, which motivate continued learning and engagement.',
  },
  {
    question: 'Can multiple children use one account?',
    answer: 'Yes! Parent accounts can manage multiple child profiles. Each child has their own progress tracking, badges, and personalized learning experience.',
  },
  {
    question: 'Is there sound in the games?',
    answer: 'Yes! Our games include fun sound effects to make learning more engaging. However, you can easily toggle sounds on/off using the sound button in the navigation bar.',
  },
  {
    question: 'How can I contact support?',
    answer: 'You can reach us via WhatsApp at +233245168718 or email us at msoftghana@gmail.com. Visit our Contact page for more options. We typically respond within 24-48 hours.',
  },
];

export default function FAQ() {
  const { playSound } = useSound();

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-6">
            <HelpCircle className="h-10 w-10 text-primary-foreground" />
          </div>
          <h1 className="text-4xl font-fredoka text-gradient-primary mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-xl font-nunito text-muted-foreground">
            Got questions? We've got answers! 🙋‍♂️
          </p>
        </div>

        <Card className="border-4 border-primary/30 shadow-playful mb-8">
          <CardContent className="p-6">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger 
                    className="font-nunito font-bold text-left text-foreground hover:text-primary"
                    onClick={() => playSound('click')}
                  >
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="font-nunito text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>

        {/* Still Have Questions */}
        <Card className="border-4 border-primary/30 shadow-playful text-center">
          <CardHeader>
            <CardTitle className="font-fredoka text-2xl">
              Still Have Questions?
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="font-nunito text-muted-foreground">
              We're here to help! Reach out to us anytime.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button variant="hero" onClick={() => playSound('click')}>
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Contact Us
                </Button>
              </Link>
              <a href="mailto:msoftghana@gmail.com">
                <Button variant="outline" onClick={() => playSound('click')}>
                  <Mail className="mr-2 h-4 w-4" />
                  Email Support
                </Button>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
