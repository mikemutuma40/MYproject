import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useSound } from '@/contexts/SoundContext';
import { lessons, Lesson, Question } from '@/data/lessons';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Lock, Play, Trophy, Star, ArrowLeft, CheckCircle, XCircle } from 'lucide-react';
import { toast } from 'sonner';
import { Link, Navigate } from 'react-router-dom';
import progressImage from '@/assets/progress-treasure.jpg';

export default function Games() {
  const { user, isAuthenticated } = useAuth();
  const { playSound } = useSound();
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  if (!isAuthenticated) {
    return <Navigate to="/auth" />;
  }

  const isLevelUnlocked = (lessonId: number): boolean => {
    if (lessonId === 1) return true;
    return user?.unlockedLevels?.includes(lessonId) || false;
  };

  const isLevelCompleted = (lessonId: number): boolean => {
    return user?.completedLessons?.includes(lessonId) || false;
  };

  const startGame = (lesson: Lesson) => {
    if (!isLevelUnlocked(lesson.id)) {
      playSound('wrong');
      toast.error('Complete the previous level first! 🔒');
      return;
    }
    playSound('click');
    setSelectedLesson(lesson);
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedAnswer(null);
    setShowExplanation(false);
  };

  const handleAnswer = (answerIndex: number) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(answerIndex);
    const question = selectedLesson!.questions[currentQuestion];
    
    if (answerIndex === question.correctAnswer) {
      playSound('correct');
      setScore(score + 1);
      toast.success('Correct! Great job! ⭐');
    } else {
      playSound('wrong');
      toast.error('Not quite right. Keep trying! 💪');
    }
    setShowExplanation(true);
  };

  const nextQuestion = () => {
    playSound('click');
    if (currentQuestion < selectedLesson!.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setShowResult(true);
      if (score >= selectedLesson!.questions.length * 0.7) {
        playSound('levelUp');
      }
    }
  };

  const backToLessons = () => {
    playSound('click');
    setSelectedLesson(null);
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
  };

  // Quiz Screen
  if (selectedLesson && !showResult) {
    const question = selectedLesson.questions[currentQuestion];
    const progress = ((currentQuestion + 1) / selectedLesson.questions.length) * 100;

    return (
      <div className="min-h-screen py-8 px-4">
        <div className="container mx-auto max-w-3xl">
          <Button variant="ghost" onClick={backToLessons} className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Lessons
          </Button>

          <Card className="border-4 border-primary/30 shadow-playful">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="font-fredoka text-2xl text-primary">
                  {selectedLesson.title}: {selectedLesson.subtitle}
                </CardTitle>
                <span className="font-nunito font-bold text-muted-foreground">
                  Question {currentQuestion + 1} of {selectedLesson.questions.length}
                </span>
              </div>
              <Progress value={progress} className="h-3 mt-4" />
            </CardHeader>
            <CardContent>
              <h3 className="text-xl md:text-2xl font-nunito font-bold text-foreground mb-6">
                {question.question}
              </h3>

              <div className="grid gap-3">
                {question.options.map((option, index) => {
                  let buttonClass = 'w-full text-left justify-start h-auto py-4 px-6 text-lg';
                  let variant: 'outline' | 'success' | 'destructive' = 'outline';
                  
                  if (selectedAnswer !== null) {
                    if (index === question.correctAnswer) {
                      variant = 'success';
                    } else if (index === selectedAnswer) {
                      variant = 'destructive';
                    }
                  }

                  return (
                    <Button
                      key={index}
                      variant={variant}
                      className={buttonClass}
                      onClick={() => handleAnswer(index)}
                      disabled={selectedAnswer !== null}
                    >
                      <span className="font-nunito font-semibold mr-3 w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                        {String.fromCharCode(65 + index)}
                      </span>
                      {option}
                      {selectedAnswer !== null && index === question.correctAnswer && (
                        <CheckCircle className="ml-auto h-6 w-6" />
                      )}
                      {selectedAnswer !== null && index === selectedAnswer && index !== question.correctAnswer && (
                        <XCircle className="ml-auto h-6 w-6" />
                      )}
                    </Button>
                  );
                })}
              </div>

              {showExplanation && (
                <div className="mt-6 p-4 bg-muted rounded-xl animate-slide-up">
                  <p className="font-nunito font-semibold text-foreground">
                    💡 {question.explanation}
                  </p>
                </div>
              )}

              {selectedAnswer !== null && (
                <Button 
                  variant="hero" 
                  size="lg" 
                  className="w-full mt-6"
                  onClick={nextQuestion}
                >
                  {currentQuestion < selectedLesson.questions.length - 1 ? 'Next Question →' : 'See Results 🎉'}
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Results Screen
  if (showResult && selectedLesson) {
    const percentage = Math.round((score / selectedLesson.questions.length) * 100);
    const passed = percentage >= 70;

    return (
      <div className="min-h-screen py-8 px-4">
        <div className="container mx-auto max-w-2xl">
          <Card className="border-4 border-primary/30 shadow-playful text-center">
            <CardHeader>
              <div className="w-24 h-24 mx-auto mb-4 rounded-full flex items-center justify-center bg-gradient-hero animate-pulse-glow">
                <Trophy className="h-12 w-12 text-primary-foreground" />
              </div>
              <CardTitle className="font-fredoka text-3xl text-gradient-primary">
                {passed ? 'Congratulations! 🎉' : 'Good Try! 💪'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-6xl font-fredoka text-primary">
                {score}/{selectedLesson.questions.length}
              </div>
              <p className="text-xl font-nunito text-muted-foreground">
                You scored {percentage}%
              </p>
              
              {passed ? (
                <div className="p-4 bg-accent/20 rounded-xl">
                  <p className="font-nunito font-semibold text-accent">
                    🌟 You passed! Great job learning about {selectedLesson.title}!
                  </p>
                </div>
              ) : (
                <div className="p-4 bg-treasure-yellow/20 rounded-xl">
                  <p className="font-nunito font-semibold text-foreground">
                    Keep practicing! You need 70% to pass this level.
                  </p>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="outline" size="lg" onClick={() => startGame(selectedLesson)}>
                  Try Again
                </Button>
                <Button variant="hero" size="lg" onClick={backToLessons}>
                  Back to Lessons
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Lessons Grid
  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto">
        {/* Progress Banner */}
        <div className="mb-8 rounded-2xl overflow-hidden shadow-playful">
          <img 
            src={progressImage} 
            alt="Your Course Progress" 
            className="w-full h-auto object-cover"
          />
        </div>

        <h1 className="text-4xl font-fredoka text-center text-gradient-primary mb-4">
          Bible Trivia Games
        </h1>
        <p className="text-xl font-nunito text-center text-muted-foreground mb-12">
          Complete each level to unlock the next! 🔓
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {lessons.map((lesson, index) => {
            const unlocked = isLevelUnlocked(lesson.id);
            const completed = isLevelCompleted(lesson.id);

            return (
              <Card 
                key={lesson.id}
                className={`border-4 transition-all cursor-pointer ${
                  unlocked 
                    ? 'border-primary/30 shadow-playful hover:shadow-card-hover hover:-translate-y-2' 
                    : 'border-muted opacity-70'
                }`}
                onClick={() => startGame(lesson)}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <div className={`${lesson.color} w-12 h-12 rounded-xl flex items-center justify-center`}>
                      <span className="font-fredoka text-xl text-primary-foreground">{lesson.id}</span>
                    </div>
                    {!unlocked && <Lock className="h-6 w-6 text-muted-foreground" />}
                    {completed && <Star className="h-6 w-6 text-treasure-yellow fill-treasure-yellow" />}
                  </div>
                </CardHeader>
                <CardContent>
                  <h3 className="font-fredoka text-xl text-foreground mb-1">
                    Lesson {lesson.id}: {lesson.title}
                  </h3>
                  <p className="font-nunito text-sm text-muted-foreground mb-3">
                    {lesson.subtitle}
                  </p>
                  <p className="font-nunito text-sm text-muted-foreground mb-4">
                    {lesson.description}
                  </p>
                  <Button 
                    variant={unlocked ? 'hero' : 'locked'} 
                    size="sm" 
                    className="w-full"
                    disabled={!unlocked}
                  >
                    {completed ? (
                      <>
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Play Again
                      </>
                    ) : unlocked ? (
                      <>
                        <Play className="mr-2 h-4 w-4" />
                        Start Quiz
                      </>
                    ) : (
                      <>
                        <Lock className="mr-2 h-4 w-4" />
                        Locked
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
