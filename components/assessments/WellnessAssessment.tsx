'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const wellnessQuestions = [
  "How would you rate your overall mood today?",
  "How well have you been sleeping recently?",
  "How manageable is your stress level?",
  "How connected do you feel to others?",
  "How satisfied are you with your academic/work life?"
];

const wellnessOptions = [
  "Very poor",
  "Poor",
  "Fair",
  "Good",
  "Excellent"
];

export default function WellnessAssessment() {
  const [scores, setScores] = useState<number[]>(Array(5).fill(-1));
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const handleScoreChange = (questionIndex: number, score: number) => {
    const newScores = [...scores];
    newScores[questionIndex] = score;
    setScores(newScores);
    
    if (questionIndex < wellnessQuestions.length - 1) {
      setTimeout(() => setCurrentQuestion(questionIndex + 1), 300);
    }
  };

  const calculateResults = () => {
    const totalScore = scores.reduce((sum, score) => sum + (score > -1 ? score : 0), 0);
    const maxScore = wellnessQuestions.length * 4; // 0-4 scale
    const percentage = (totalScore / maxScore) * 100;
    
    let wellnessLevel = "Excellent";
    let recommendation = "You're doing great! Continue your current self-care practices.";
    
    if (percentage < 25) {
      wellnessLevel = "Needs Attention";
      recommendation = "Consider reaching out for support and focusing on self-care strategies.";
    } else if (percentage < 50) {
      wellnessLevel = "Fair";
      recommendation = "There's room for improvement. Consider trying some wellness activities.";
    } else if (percentage < 75) {
      wellnessLevel = "Good";
      recommendation = "You're doing well overall. Keep up the good work!";
    }

    return { totalScore, percentage, wellnessLevel, recommendation };
  };

  const { totalScore, percentage, wellnessLevel, recommendation } = calculateResults();

  if (showResults) {
    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Wellness Check-in Results</CardTitle>
          <CardDescription>Your current wellness snapshot</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center p-6 bg-orange-50 rounded-lg">
            <div className="text-3xl font-bold text-orange-600 mb-2">{wellnessLevel}</div>
            <div className="text-lg">Wellness Score: {Math.round(percentage)}%</div>
          </div>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h4 className="font-semibold mb-2">Recommendation:</h4>
            <p>{recommendation}</p>
          </div>

          <div className="flex gap-4">
            <Button onClick={() => { setShowResults(false); setCurrentQuestion(0); setScores(Array(5).fill(-1)); }} variant="outline">
              Retake Check-in
            </Button>
            <Button onClick={() => window.location.href = '/support'}>
              View Support Options
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Quick Wellness Check-in</CardTitle>
        <CardDescription>
          Question {currentQuestion + 1} of {wellnessQuestions.length}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="bg-orange-50 p-4 rounded-lg">
          <h3 className="text-lg font-medium text-orange-700">{wellnessQuestions[currentQuestion]}</h3>
        </div>

        <div className="space-y-3">
          {wellnessOptions.map((option, index) => (
            <Button
              key={index}
              variant={scores[currentQuestion] === index ? "default" : "outline"}
              className="w-full justify-start h-auto py-3 px-4 text-left"
              onClick={() => handleScoreChange(currentQuestion, index)}
            >
              <span className="font-medium mr-2">{index} -</span>
              {option}
            </Button>
          ))}
        </div>

        <div className="flex justify-between pt-4">
          <Button 
            variant="outline" 
            onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
            disabled={currentQuestion === 0}
          >
            Previous
          </Button>
          
          <span className="text-sm text-gray-500 self-center">
            {currentQuestion + 1} of {wellnessQuestions.length}
          </span>
          
          <Button 
            onClick={() => {
              if (currentQuestion === wellnessQuestions.length - 1) {
                setShowResults(true);
              } else {
                setCurrentQuestion(currentQuestion + 1);
              }
            }}
            disabled={scores[currentQuestion] === -1}
          >
            {currentQuestion === wellnessQuestions.length - 1 ? 'See Results' : 'Next'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}