import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export default function Assessment() {
  const assessments = [
    {
      title: "PHQ-9 Depression Assessment",
      description: "Measures depression severity over the last 2 weeks",
      questions: 9,
      time: "3-5 minutes",
      icon: "📊",
      link: "/assessment/phq9",
      color: "blue"
    },
    {
      title: "GAD-7 Anxiety Assessment", 
      description: "Measures anxiety severity over the last 2 weeks",
      questions: 7,
      time: "2-4 minutes",
      icon: "😰",
      link: "/assessment/gad7",
      color: "green"
    },
    {
      title: "GHQ-12 General Health Questionnaire",
      description: "Comprehensive screening for general psychological distress",
      questions: 12,
      time: "4-6 minutes",
      icon: "💭",
      link: "/assessment/ghq12",
      color: "purple"
    },
    {
      title: "Wellness Check-in",
      description: "Quick overall mental wellness assessment",
      questions: 5,
      time: "1-2 minutes",
      icon: "🌱",
      link: "/assessment/wellness",
      color: "orange"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      
      <div className="max-w-6xl mx-auto px-4 py-12">
        <section className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Mental Health Assessments</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Take a quick, confidential assessment to understand your mental health needs and get personalized recommendations.
          </p>
        </section>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {assessments.map((assessment, index) => (
            <Card key={index} className={`hover:shadow-lg transition-shadow border-l-4 border-l-${assessment.color}-400`}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{assessment.icon}</div>
                  <div>
                    <CardTitle className="text-xl">{assessment.title}</CardTitle>
                    <CardDescription>{assessment.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="space-y-1 text-sm text-gray-600">
                    <div>📝 {assessment.questions} questions</div>
                    <div>⏱️ {assessment.time}</div>
                  </div>
                  <Link href={assessment.link}>
                    <Button className={`bg-${assessment.color}-600 hover:bg-${assessment.color}-700`}>
                      Start Assessment
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="bg-white/80 backdrop-blur-sm">
          <CardContent className="p-6">
            <h3 className="font-semibold mb-2">About These Assessments</h3>
            <p className="text-sm text-gray-600 mb-4">
              These are standardized screening tools used by healthcare professionals worldwide. Your results are confidential and will help us recommend the most appropriate support options for you.
            </p>
            <div className="grid md:grid-cols-3 gap-4 text-xs text-gray-500">
              <div>
                <strong>PHQ-9:</strong> Patient Health Questionnaire - Depression screening
              </div>
              <div>
                <strong>GAD-7:</strong> Generalized Anxiety Disorder assessment
              </div>
              <div>
                <strong>GHQ-12:</strong> General Health Questionnaire - Overall psychological distress
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}