'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const ghq12Questions = [
  "Been able to concentrate on whatever you're doing?",
  "Lost much sleep over worry?",
  "Felt that you are playing a useful part in things?",
  "Felt capable of making decisions about things?",
  "Felt constantly under strain?",
  "Felt you couldn't overcome your difficulties?",
  "Been able to enjoy your normal day-to-day activities?",
  "Been able to face up to your problems?",
  "Been feeling unhappy or depressed?",
  "Been losing confidence in yourself?",
  "Been thinking of yourself as a worthless person?",
  "Been feeling reasonably happy, all things considered?"
];

// Note: GHQ-12 uses bimodal scoring (0-0-1-1) or Likert scoring (0-1-2-3)
// We'll use the standard bimodal scoring for clinical screening
const ghqOptions = [
  "Better than usual",
  "Same as usual", 
  "Less than usual",
  "Much less than usual"
];

export default function GHQ12Assessment() {
  const [scores, setScores] = useState<number[]>(Array(12).fill(-1)); // -1 means not answered
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showResults, setShowResults] = useState(false);

  // GHQ-12 scoring: For positive questions (0,2,3,6,7,11): 0,0,1,1
  // For negative questions (1,4,5,8,9,10): 1,1,0,0
  const getQuestionScore = (questionIndex: number, responseIndex: number) => {
    const positiveQuestions = [0, 2, 3, 6, 7, 11]; // Questions framed positively
    const isPositiveQuestion = positiveQuestions.includes(questionIndex);
    
    if (isPositiveQuestion) {
      // Positive questions: 0,0,1,1 scoring
      return responseIndex >= 2 ? 1 : 0;
    } else {
      // Negative questions: 1,1,0,0 scoring  
      return responseIndex < 2 ? 1 : 0;
    }
  };

  const handleScoreChange = (questionIndex: number, responseIndex: number) => {
    const score = getQuestionScore(questionIndex, responseIndex);
    const newScores = [...scores];
    newScores[questionIndex] = score;
    setScores(newScores);
    
    if (questionIndex < ghq12Questions.length - 1) {
      setTimeout(() => setCurrentQuestion(questionIndex + 1), 300);
    }
  };

  const calculateResults = () => {
    const totalScore = scores.reduce((sum, score) => sum + (score > -1 ? score : 0), 0);
    
    // GHQ-12 interpretation (standard clinical thresholds)
    let severity = "No significant psychological distress";
    let recommendation = "Your results suggest good general psychological health.";
    
    if (totalScore >= 1 && totalScore <= 3) {
      severity = "Mild psychological distress";
      recommendation = "You may be experiencing some mild distress. Consider self-help strategies or talking with a peer supporter.";
    } else if (totalScore >= 4 && totalScore <= 7) {
      severity = "Moderate psychological distress";
      recommendation = "Your results suggest moderate distress. We recommend speaking with a counselor or mental health professional.";
    } else if (totalScore >= 8) {
      severity = "Severe psychological distress";
      recommendation = "Your results indicate significant psychological distress. It's important to seek professional help. Consider booking a counseling session or contacting crisis support.";
    }

    // Domain analysis (simplified)
    const anxietyItems = [1, 4, 5]; // Worry, strain, difficulties
    const depressionItems = [8, 9, 10]; // Unhappy, confidence, worthlessness
    const socialDysfunction = [0, 2, 3, 6, 7, 11]; // Concentration, usefulness, decisions, enjoyment, problem-facing, happiness
    
    const anxietyScore = anxietyItems.reduce((sum, index) => sum + (scores[index] > -1 ? scores[index] : 0), 0);
    const depressionScore = depressionItems.reduce((sum, index) => sum + (scores[index] > -1 ? scores[index] : 0), 0);
    const socialScore = socialDysfunction.reduce((sum, index) => sum + (scores[index] > -1 ? scores[index] : 0), 0);

    return { totalScore, severity, recommendation, anxietyScore, depressionScore, socialScore };
  };

  const { totalScore, severity, recommendation, anxietyScore, depressionScore, socialScore } = calculateResults();

  if (showResults) {
    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>GHQ-12 General Health Assessment Results</CardTitle>
          <CardDescription>Your general psychological well-being screening results</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center p-6 bg-purple-50 rounded-lg">
            <div className="text-3xl font-bold text-purple-600 mb-2">{totalScore}/12</div>
            <div className="text-lg font-semibold">{severity}</div>
          </div>
          
          {/* Domain Scores */}
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-blue-50 p-3 rounded">
              <div className="text-sm text-blue-600">Anxiety</div>
              <div className="font-bold">{anxietyScore}/3</div>
            </div>
            <div className="bg-red-50 p-3 rounded">
              <div className="text-sm text-red-600">Depression</div>
              <div className="font-bold">{depressionScore}/3</div>
            </div>
            <div className="bg-green-50 p-3 rounded">
              <div className="text-sm text-green-600">Social Function</div>
              <div className="font-bold">{socialScore}/6</div>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h4 className="font-semibold mb-2">Recommendation:</h4>
            <p>{recommendation}</p>
          </div>

          {totalScore >= 4 && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <h4 className="font-semibold text-red-800 mb-2">Important:</h4>
              <p className="text-red-700">
                Based on your GHQ-12 score, we recommend connecting with a mental health professional for further assessment.
                <Button variant="link" className="p-0 ml-1 text-red-700">
                  <a href="/get-help">Get help now</a>
                </Button>
              </p>
            </div>
          )}

          <div className="flex gap-4">
            <Button onClick={() => { setShowResults(false); setCurrentQuestion(0); setScores(Array(12).fill(-1)); }} variant="outline">
              Retake Assessment
            </Button>
            <Button onClick={() => window.location.href = '/support'}>
              View Support Options
            </Button>
          </div>

          <div className="text-xs text-gray-500 border-t pt-4">
            <strong>Note:</strong> GHQ-12 is a screening tool for general psychological distress. A score of 4 or more suggests significant distress that may benefit from professional support.
          </div>
        </CardContent>
      </Card>
    );
  }

  const isPositiveQuestion = [0, 2, 3, 6, 7, 11].includes(currentQuestion);

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>GHQ-12 General Health Questionnaire</CardTitle>
        <CardDescription>
          Question {currentQuestion + 1} of {ghq12Questions.length}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="bg-purple-50 p-4 rounded-lg">
          <h3 className="font-semibold mb-2">Compared to your usual self, have you recently:</h3>
          <h4 className="text-lg font-medium text-purple-700">
            {ghq12Questions[currentQuestion]}
          </h4>
          {isPositiveQuestion && (
            <p className="text-sm text-purple-600 mt-2">
              💡 This is a positive aspect - "Better than usual" is the healthiest response
            </p>
          )}
        </div>

        <div className="space-y-3">
          {ghqOptions.map((option, index) => (
            <Button
              key={index}
              variant={scores[currentQuestion] === getQuestionScore(currentQuestion, index) ? "default" : "outline"}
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
            {currentQuestion + 1} of {ghq12Questions.length}
          </span>
          
          <Button 
            onClick={() => {
              if (currentQuestion === ghq12Questions.length - 1) {
                setShowResults(true);
              } else {
                setCurrentQuestion(currentQuestion + 1);
              }
            }}
            disabled={scores[currentQuestion] === -1}
          >
            {currentQuestion === ghq12Questions.length - 1 ? 'See Results' : 'Next'}
          </Button>
        </div>

        <div className="text-xs text-gray-500 bg-gray-50 p-3 rounded">
          <strong>About GHQ-12:</strong> This questionnaire assesses your general psychological well-being over the last few weeks. It helps identify areas where you might need support.
        </div>
      </CardContent>
    </Card>
  );
}