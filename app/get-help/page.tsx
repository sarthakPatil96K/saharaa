import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function GetHelp() {
  const urgentOptions = [
    {
      title: "Crisis Text Line",
      description: "Text HOME to 741741",
      type: "urgent",
      action: "Text Now"
    },
    {
      title: "Suicide Prevention Lifeline",
      description: "Call 988",
      type: "urgent", 
      action: "Call Now"
    },
    {
      title: "Emergency Services",
      description: "Call 911",
      type: "emergency",
      action: "Call 911"
    }
  ];

  const supportOptions = [
    {
      title: "Talk to Someone Now",
      description: "Immediate chat support",
      icon: "💬",
      link: "/chat"
    },
    {
      title: "Book Counseling Session", 
      description: "Schedule with a professional",
      icon: "📅",
      link: "/counseling"
    },
    {
      title: "Peer Support",
      description: "Connect with student volunteers",
      icon: "👥", 
      link: "/peer-support"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Urgent Help Section */}
        <section className="mb-12">
          <h1 className="text-4xl font-bold text-center mb-8">Get Help Now</h1>
          
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-red-800 mb-4">Urgent Help</h2>
            <div className="space-y-4">
              {urgentOptions.map((option, index) => (
                <div key={index} className={`p-4 rounded-lg ${
                  option.type === 'emergency' ? 'bg-red-100 border border-red-300' : 'bg-white'
                }`}>
                  <h3 className="font-semibold text-lg">{option.title}</h3>
                  <p className="text-gray-700">{option.description}</p>
                  <Button className={`mt-2 ${
                    option.type === 'emergency' ? 'bg-red-600 hover:bg-red-700' : ''
                  }`}>
                    {option.action}
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Support Options */}
          <div className="grid md:grid-cols-3 gap-6">
            {supportOptions.map((option, index) => (
              <Link key={index} href={option.link}>
                <div className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow cursor-pointer">
                  <div className="text-4xl mb-4">{option.icon}</div>
                  <h3 className="text-xl font-semibold mb-2">{option.title}</h3>
                  <p className="text-gray-600">{option.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Additional Resources */}
        <section className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold mb-4">More Ways to Get Support</h2>
          <div className="space-y-4">
            <Link href="/assessment">
              <Button variant="outline" className="w-full justify-start">
                📊 Take Mental Health Assessment
              </Button>
            </Link>
            <Link href="/resources">
              <Button variant="outline" className="w-full justify-start">
                📚 Access Self-Help Resources
              </Button>
            </Link>
            <Link href="/support">
              <Button variant="outline" className="w-full justify-start">
                ℹ️ Learn About All Support Options
              </Button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}