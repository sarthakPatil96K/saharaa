import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Support() {
  const supportOptions = [
 
    {
    icon: "🤖",
    title: "AI Support Assistant",
    description: "Immediate mental health first aid and coping strategies",
    link: "/chat"
    },
    {
      icon: "💬",
      title: "Anonymous Chat",
      description: "Talk without revealing your identity in a safe space.",
      link: "/chat"
    },
    {
      icon: "👥",
      title: "Peer Support",
      description: "Connect with trained student volunteers who understand.",
      link: "/peer-support"
    },
    {
      icon: "📅",
      title: "Professional Counseling",
      description: "Book appointments with qualified mental health professionals.",
      link: "/counseling"
    },
    {
      icon: "📊",
      title: "Mental Health Tracker",
      description: "Monitor your wellness and track your progress.",
      link: "/tracker"
    },
    {
      icon: "📚",
      title: "Resources Hub",
      description: "Access self-help materials, guides, and videos.",
      link: "/resources"
    },
    {
      icon: "🆘",
      title: "Crisis Support",
      description: "Immediate help for urgent mental health needs.",
      link: "/crisis"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      
      <div className="max-w-6xl mx-auto px-4 py-12">
        <section className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Support Options</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the support that feels right for you. All options are confidential and designed with student needs in mind.
          </p>
        </section>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {supportOptions.map((option, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">{option.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{option.title}</h3>
              <p className="text-gray-600 mb-4">{option.description}</p>
              <Link href={option.link}>
                <Button variant="outline" size="sm">Learn More</Button>
              </Link>
            </div>
          ))}
        </div>

        <section className="bg-white rounded-lg shadow-md p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Not Sure Where to Start?</h2>
          <p className="text-gray-600 mb-6">Take our quick assessment to find the best support option for your needs.</p>
          <Link href="/assessment">
            <Button size="lg">Take Quick Assessment</Button>
          </Link>
        </section>
      </div>
    </div>
  );
}