import Header from '@/components/Header';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Brain, Users, MessageCircle, Clock, ArrowRight } from 'lucide-react';

export default function Home() {
  const quickAssessments = [
    {
      title: "PHQ-9 Depression",
      description: "9 questions, 3-5 minutes",
      icon: "😔",
      link: "/assessment/phq9",
      color: "blue"
    },
    {
      title: "GAD-7 Anxiety", 
      description: "7 questions, 2-3 minutes",
      icon: "😰",
      link: "/assessment/gad7",
      color: "green"
    },
    {
      title: "GHQ-12 Wellbeing",
      description: "12 questions, 4-6 minutes",
      icon: "💭",
      link: "/assessment/ghq12",
      color: "purple"
    },
    {
      title: "Quick Wellness Check",
      description: "5 questions, 1-2 minutes",
      icon: "🌱",
      link: "/assessment/wellness",
      color: "orange"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      
      {/* Hero Section */}
      <section className="text-center py-20 px-4">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          You're Not Alone. <span className="text-primary-600">SAHARA</span> is Here for You.
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Mental health support should be accessible, understanding, and tailored to the unique challenges students face.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/get-help">
            <Button size="lg" className="bg-primary-600 hover:bg-primary-700">
              Get Immediate Help
            </Button>
          </Link>
          <Link href="/assessment">
            <Button variant="outline" size="lg" className="border-primary-600 text-primary-600 hover:bg-primary-50">
              Take Quick Assessment
            </Button>
          </Link>
        </div>
      </section>

      {/* Quick Assessment Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Brain className="w-4 h-4" />
              Quick Self-Assessment
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Understand Your Mental Wellness</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Take a confidential assessment to gain insights into your mental health and get personalized recommendations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {quickAssessments.map((assessment, index) => (
              <Link key={index} href={assessment.link}>
                <div className={`bg-${assessment.color}-50 border-2 border-${assessment.color}-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:translate-y-[-4px] cursor-pointer group`}>
                  <div className="text-3xl mb-3">{assessment.icon}</div>
                  <h3 className="font-semibold text-gray-900 mb-2">{assessment.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{assessment.description}</p>
                  <div className="flex items-center text-primary-600 font-medium text-sm group-hover:gap-2 transition-all">
                    Start Assessment
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Link href="/assessment">
              <Button variant="outline" className="border-gray-300">
                View All Assessments
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">How SAHARA Supports You</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Peer-to-Peer Support</h3>
              <p className="text-gray-600">Connect with certified student volunteers who understand your journey.</p>
            </div>
            
            <div className="text-center p-6">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">AI Mental Health Assistant</h3>
              <p className="text-gray-600">Get immediate support and coping strategies anytime, anywhere.</p>
            </div>
            
            <div className="text-center p-6">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">24/7 Available Resources</h3>
              <p className="text-gray-600">Access self-help tools, crisis support, and professional resources.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Section */}
      <section className="py-12 bg-red-50 border-t border-b border-red-200">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold text-red-800 mb-4">Need Immediate Help?</h3>
          <p className="text-red-700 mb-4">
            If you're in crisis or having thoughts of suicide, please contact emergency services immediately.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-red-600 hover:bg-red-700">
              🚨 Emergency: Call 988
            </Button>
            <Button variant="outline" className="border-red-600 text-red-600 hover:bg-red-50">
              Crisis Text Line: Text HOME to 741741
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}