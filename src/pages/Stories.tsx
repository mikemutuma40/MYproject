import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useSound } from '@/contexts/SoundContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, Play, Clock, ArrowLeft } from 'lucide-react';
import { Navigate } from 'react-router-dom';

interface Story {
  id: number;
  title: string;
  description: string;
  duration: string;
  color: string;
  content: string[];
}

const stories: Story[] = [
  {
    id: 1,
    title: 'The Creation Story',
    description: 'How God made the world in six days',
    duration: '5 min read',
    color: 'bg-treasure-green',
    content: [
      "In the beginning, there was nothing but darkness. Then God said, 'Let there be light!' And there was light. God saw that the light was good, and He separated the light from the darkness. He called the light 'day' and the darkness 'night.' This was the first day.",
      "On the second day, God made the sky. He separated the waters above from the waters below, creating a beautiful blue sky above the earth.",
      "On the third day, God gathered the waters together and let dry land appear. He called the dry land 'earth' and the gathered waters 'seas.' Then God made plants, trees, and flowers to grow on the earth.",
      "On the fourth day, God made the sun, moon, and stars. The sun to light the day, and the moon and stars to light the night sky.",
      "On the fifth day, God filled the seas with fish and the sky with birds. He blessed them and told them to multiply.",
      "On the sixth day, God made all the animals that live on land. Then, God made something very special - He made humans! He created Adam from the dust of the ground and breathed life into him.",
      "On the seventh day, God rested. He looked at everything He had made and saw that it was very good. And that's why we have a special day each week to rest and remember God.",
    ],
  },
  {
    id: 2,
    title: 'Noah and the Ark',
    description: 'The great flood and God\'s promise',
    duration: '7 min read',
    color: 'bg-treasure-blue',
    content: [
      "Long ago, people on earth had become very wicked. They forgot about God and did many bad things. This made God very sad.",
      "But there was one man who loved God and tried to do what was right. His name was Noah. God was pleased with Noah.",
      "God told Noah, 'I am going to send a great flood to wash away all the wickedness. But I will save you and your family. Build a big boat called an ark.'",
      "Noah obeyed God. He built a huge ark, even though people laughed at him. It took many years, but Noah kept working.",
      "When the ark was ready, God told Noah to bring two of every kind of animal into the ark. Noah gathered lions, elephants, birds, and all sorts of creatures.",
      "Then the rain began to fall. It rained for forty days and forty nights! The whole earth was covered with water. But Noah, his family, and all the animals were safe inside the ark.",
      "When the rain stopped, Noah sent out a dove to find dry land. One day, the dove came back with an olive branch! The water was going down.",
      "Finally, everyone could leave the ark. God put a beautiful rainbow in the sky as a promise that He would never flood the whole earth again.",
    ],
  },
  {
    id: 3,
    title: 'David and Goliath',
    description: 'A young boy defeats a giant',
    duration: '6 min read',
    color: 'bg-treasure-orange',
    content: [
      "The Israelites were at war with the Philistines. The Philistines had a mighty warrior named Goliath. He was a giant, over nine feet tall!",
      "Every day, Goliath would come out and challenge the Israelites. 'Send someone to fight me!' he would shout. But everyone was too afraid.",
      "One day, a young shepherd boy named David came to bring food to his brothers who were soldiers. David heard Goliath's challenge.",
      "'Who is this giant that he should defy the army of the living God?' David asked. 'I will fight him!'",
      "King Saul tried to give David his armor, but it was too big and heavy. David said, 'I don't need armor. God will protect me.'",
      "David picked up five smooth stones from a stream and took his sling. He walked toward Goliath.",
      "Goliath laughed. 'Am I a dog that you come at me with sticks?' But David said, 'You come with sword and spear, but I come in the name of the Lord!'",
      "David put a stone in his sling and threw it. The stone hit Goliath right in the forehead, and the giant fell down!",
      "That day, David showed everyone that with God on your side, you can overcome any challenge, no matter how big.",
    ],
  },
  {
    id: 4,
    title: 'Daniel in the Lion\'s Den',
    description: 'Faith in the face of danger',
    duration: '6 min read',
    color: 'bg-treasure-purple',
    content: [
      "Daniel was a young man who loved God very much. He lived in a land ruled by King Darius.",
      "Daniel was so wise and honest that the king made him one of the most important leaders in the kingdom. This made other leaders jealous.",
      "The jealous leaders tricked the king into making a new law: for thirty days, no one could pray to anyone except the king. Anyone who disobeyed would be thrown into a den of hungry lions!",
      "But Daniel kept praying to God three times every day, just like he always did. He wouldn't stop talking to God, no matter what.",
      "When the jealous leaders caught Daniel praying, they told the king. Even though King Darius liked Daniel, he had to obey his own law.",
      "Daniel was thrown into the lions' den. The king couldn't sleep all night, worried about his friend.",
      "Early the next morning, the king rushed to the den. 'Daniel! Has your God saved you?' he called out.",
      "'Yes, my king!' Daniel answered. 'God sent an angel to shut the lions' mouths. They haven't hurt me at all!'",
      "The king was overjoyed! He ordered Daniel to be lifted out. Then he made a new law that everyone should respect Daniel's God. Daniel's faith had saved him!",
    ],
  },
  {
    id: 5,
    title: 'The Birth of Jesus',
    description: 'The greatest gift to the world',
    duration: '5 min read',
    color: 'bg-treasure-yellow',
    content: [
      "Long, long ago, God made a wonderful promise. He would send a special baby who would grow up to be the Savior of the world.",
      "An angel named Gabriel visited a young woman named Mary. 'Don't be afraid,' the angel said. 'God has chosen you to be the mother of His Son. You will name Him Jesus.'",
      "Mary was engaged to a kind man named Joseph. An angel also visited Joseph in a dream, telling him to take care of Mary and the special baby.",
      "Mary and Joseph had to travel to a town called Bethlehem. When they arrived, the town was so crowded that there was no room for them at any inn.",
      "A kind innkeeper let them stay in his stable, where the animals lived. That night, baby Jesus was born! Mary wrapped Him in cloths and laid Him in a manger.",
      "Out in the fields, shepherds were watching their sheep. Suddenly, an angel appeared! 'I bring you good news of great joy! Today a Savior has been born in Bethlehem!'",
      "The shepherds hurried to find baby Jesus. They found Him just as the angel said, lying in a manger. They told everyone what they had seen and heard.",
      "Far away, wise men saw a special star in the sky. They followed it until they found Jesus. They brought Him gifts of gold, frankincense, and myrrh.",
      "Baby Jesus was the greatest gift God ever gave to the world. He came to show us God's love and to save us from our sins.",
    ],
  },
];

export default function Stories() {
  const { isAuthenticated } = useAuth();
  const { playSound } = useSound();
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [currentPage, setCurrentPage] = useState(0);

  if (!isAuthenticated) {
    return <Navigate to="/auth" />;
  }

  const openStory = (story: Story) => {
    playSound('click');
    setSelectedStory(story);
    setCurrentPage(0);
  };

  const closeStory = () => {
    playSound('click');
    setSelectedStory(null);
    setCurrentPage(0);
  };

  const nextPage = () => {
    playSound('click');
    if (selectedStory && currentPage < selectedStory.content.length - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    playSound('click');
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  // Story Reader
  if (selectedStory) {
    return (
      <div className="min-h-screen py-8 px-4">
        <div className="container mx-auto max-w-3xl">
          <Button variant="ghost" onClick={closeStory} className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Stories
          </Button>

          <Card className="border-4 border-primary/30 shadow-playful">
            <CardHeader className={`${selectedStory.color} text-primary-foreground rounded-t-lg`}>
              <CardTitle className="font-fredoka text-3xl">
                {selectedStory.title}
              </CardTitle>
              <p className="font-nunito opacity-90">
                Page {currentPage + 1} of {selectedStory.content.length}
              </p>
            </CardHeader>
            <CardContent className="p-8">
              <p className="text-xl font-nunito leading-relaxed text-foreground animate-slide-up">
                {selectedStory.content[currentPage]}
              </p>

              <div className="flex justify-between mt-8">
                <Button 
                  variant="outline" 
                  onClick={prevPage}
                  disabled={currentPage === 0}
                >
                  ← Previous
                </Button>
                <Button 
                  variant="hero"
                  onClick={nextPage}
                  disabled={currentPage === selectedStory.content.length - 1}
                >
                  Next →
                </Button>
              </div>

              {currentPage === selectedStory.content.length - 1 && (
                <div className="mt-8 text-center p-4 bg-muted rounded-xl animate-slide-up">
                  <p className="font-fredoka text-xl text-primary">
                    🌟 The End! Great job reading this story! 🌟
                  </p>
                  <Button variant="hero" className="mt-4" onClick={closeStory}>
                    Read Another Story
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Stories Grid
  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto">
        <h1 className="text-4xl font-fredoka text-center text-gradient-primary mb-4">
          Bible Stories
        </h1>
        <p className="text-xl font-nunito text-center text-muted-foreground mb-12">
          Read amazing stories from the Bible! 📖
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stories.map((story, index) => (
            <Card 
              key={story.id}
              className="border-4 border-primary/30 shadow-playful hover:shadow-card-hover hover:-translate-y-2 transition-all cursor-pointer animate-slide-up"
              onClick={() => openStory(story)}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className={`${story.color} text-primary-foreground rounded-t-lg`}>
                <div className="flex items-center justify-between">
                  <BookOpen className="h-10 w-10" />
                  <span className="flex items-center gap-1 text-sm">
                    <Clock className="h-4 w-4" />
                    {story.duration}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                <h3 className="font-fredoka text-xl text-foreground mb-2">
                  {story.title}
                </h3>
                <p className="font-nunito text-muted-foreground mb-4">
                  {story.description}
                </p>
                <Button variant="hero" size="sm" className="w-full">
                  <Play className="mr-2 h-4 w-4" />
                  Read Story
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
