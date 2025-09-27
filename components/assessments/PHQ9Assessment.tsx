'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const phq9Questions = [
  "Little interest or pleasure in doing things",
  "Feeling down, depressed, or hopeless",
  "Trouble falling or staying asleep, or sleeping too much",
  "Feeling tired or having little energy",
  "Poor appetite or overeating",
  "Feeling bad about yourself - or that you are a failure or have let yourself or your family down",
  "Trouble concentrating on things, such as reading the newspaper or watching television",
  "Moving or speaking so slowly that other people could have noticed? Or the opposite - being so fidgety or restless that you have been moving around a lot more than usual",
  "Thoughts that you would be better off dead or of hurting yourself in some way"
];

const frequencyOptions = [
  "Not at all",
  "Several days",
  "More than half the days",
  "Nearly every day"
];

export default function PHQ9Assessment() {
  const [scores, setScores] = useState<number[]>(Array(9).fill(0));
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const handleScoreChange = (questionIndex: number, score: number) => {
    const newScores = [...scores];
    newScores[questionIndex] = score;
    setScores(newScores);
    
    // Auto-advance to next question after selection
    if (questionIndex < phq9Questions.length - 1) {
      setTimeout(() => setCurrentQuestion(questionIndex + 1), 300);
    }
  };

  const calculateResults = () => {
    const totalScore = scores.reduce((sum, score) => sum + score, 0);
    
    let severity = "Minimal or no depression";
    let recommendation = "Your results suggest you're doing well. Continue practicing good mental health habits.";
    
    if (totalScore >= 5 && totalScore <= 9) {
      severity = "Mild depression";
      recommendation = "Consider talking to a peer supporter or trying self-help resources.";
    } else if (totalScore >= 10 && totalScore <= 14) {
      severity = "Moderate depression";
      recommendation = "We recommend speaking with a counselor or mental health professional.";
    } else if (totalScore >= 15 && totalScore <= 19) {
      severity = "Moderately severe depression";
      recommendation = "It's important to seek professional help. Consider booking a counseling session.";
    } else if (totalScore >= 20) {
      severity = "Severe depression";
      recommendation = "Please seek immediate professional help. Contact a counselor or crisis support.";
    }

    return { totalScore, severity, recommendation };
  };

  const { totalScore, severity, recommendation } = calculateResults();

  if (showResults) {
    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>PHQ-9 Assessment Results</CardTitle>
          <CardDescription>Your depression screening results</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center p-6 bg-blue-50 rounded-lg">
            <div className="text-3xl font-bold text-blue-600 mb-2">{totalScore}/27</div>
            <div className="text-lg font-semibold">{severity}</div>
          </div>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h4 className="font-semibold mb-2">Recommendation:</h4>
            <p>{recommendation}</p>
          </div>

          {totalScore >= 10 && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <h4 className="font-semibold text-red-800 mb-2">Important:</h4>
              <p className="text-red-700">
                Based on your score, we strongly recommend connecting with a mental health professional. 
                <Button variant="link" className="p-0 ml-1 text-red-700">
                  <a href="/get-help">Get help now</a>
                </Button>
              </p>
            </div>
          )}

          <div className="flex gap-4">
            <Button onClick={() => { setShowResults(false); setCurrentQuestion(0); setScores(Array(9).fill(0)); }} variant="outline">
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
        <CardTitle>PHQ-9 Depression Assessment</CardTitle>
        <CardDescription>
          Question {currentQuestion + 1} of {phq9Questions.length}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="font-semibold mb-2">Over the last 2 weeks, how often have you been bothered by:</h3>
          <h4 className="text-lg font-medium text-blue-700">{phq9Questions[currentQuestion]}</h4>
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
            {currentQuestion + 1} of {phq9Questions.length}
          </span>
          
          <Button 
            onClick={() => {
              if (currentQuestion === phq9Questions.length - 1) {
                setShowResults(true);
              } else {
                setCurrentQuestion(currentQuestion + 1);
              }
            }}
            disabled={scores[currentQuestion] === undefined}
          >
            {currentQuestion === phq9Questions.length - 1 ? 'See Results' : 'Next'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}