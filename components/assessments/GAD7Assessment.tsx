'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const gad7Questions = [
  "Feeling nervous, anxious, or on edge",
  "Not being able to stop or control worrying",
  "Worrying too much about different things",
  "Trouble relaxing",
  "Being so restless that it is hard to sit still",
  "Becoming easily annoyed or irritable",
  "Feeling afraid as if something awful might happen"
];

const frequencyOptions = [
  "Not at all",
  "Several days",
  "More than half the days",
  "Nearly every day"
];

export default function GAD7Assessment() {
  const [scores, setScores] = useState<number[]>(Array(7).fill(0));
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const handleScoreChange = (questionIndex: number, score: number) => {
    const newScores = [...scores];
    newScores[questionIndex] = score;
    setScores(newScores);
    
    if (questionIndex < gad7Questions.length - 1) {
      setTimeout(() => setCurrentQuestion(questionIndex + 1), 300);
    }
  };

  const calculateResults = () => {
    const totalScore = scores.reduce((sum, score) => sum + score, 0);
    
    let severity = "Minimal anxiety";
    let recommendation = "Your results suggest minimal anxiety. Continue practicing good mental health habits.";
    
    if (totalScore >= 5 && totalScore <= 9) {
      severity = "Mild anxiety";
      recommendation = "Consider mindfulness exercises or talking with a peer supporter.";
    } else if (totalScore >= 10 && totalScore <= 14) {
      severity = "Moderate anxiety";
      recommendation = "We recommend speaking with a counselor or trying anxiety management techniques.";
    } else if (totalScore >= 15) {
      severity = "Severe anxiety";
      recommendation = "It's important to seek professional help for anxiety management.";
    }

    return { totalScore, severity, recommendation };
  };

  const { totalScore, severity, recommendation } = calculateResults();

  if (showResults) {
    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>GAD-7 Anxiety Assessment Results</CardTitle>
          <CardDescription>Your anxiety screening results</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center p-6 bg-green-50 rounded-lg">
            <div className="text-3xl font-bold text-green-600 mb-2">{totalScore}/21</div>
            <div className="text-lg font-semibold">{severity}</div>
          </div>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h4 className="font-semibold mb-2">Recommendation:</h4>
            <p>{recommendation}</p>
          </div>

          <div className="flex gap-4">
            <Button onClick={() => { setShowResults(false); setCurrentQuestion(0); setScores(Array(7).fill(0)); }} variant="outline">
              Retake Assessment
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
        <CardTitle>GAD-7 Anxiety Assessment</CardTitle>
        <CardDescription>
          Question {currentQuestion + 1} of {gad7Questions.length}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="bg-green-50 p-4 rounded-lg">
          <h3 className="font-semibold mb-2">Over the last 2 weeks, how often have you been bothered by:</h3>
          <h4 className="text-lg font-medium text-green-700">{gad7Questions[currentQuestion]}</h4>
        </div>

        <div className="space-y-3">
          {frequencyOptions.map((option, index) => (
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
            {currentQuestion + 1} of {gad7Questions.length}
          </span>
          
          <Button 
            onClick={() => {
              if (currentQuestion === gad7Questions.length - 1) {
                setShowResults(true);
              } else {
                setCurrentQuestion(currentQuestion + 1);
              }
            }}
            disabled={scores[currentQuestion] === undefined}
          >
            {currentQuestion === gad7Questions.length - 1 ? 'See Results' : 'Next'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}