import Header from '@/components/Header';
import Chatbot from '@/components/chat/Chatbot';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Heart, Clock } from 'lucide-react';

export default function ChatPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col">
      <Header />
      
      {/* Main content with bottom padding */}
      <div className="max-w-6xl mx-auto px-4 py-8 pb-16 flex-1 w-full"> {/* Added pb-16 */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">AI Support Assistant</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get immediate mental health first aid, coping strategies, and resource recommendations.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-white border-gray-200">
            <CardHeader>
              <Shield className="w-8 h-8 text-green-600 mb-2" />
              <CardTitle className="text-gray-900">Confidential</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-gray-600">
                Your conversations are private and secure. No personal information is stored.
              </CardDescription>
            </CardContent>
          </Card>
          
          <Card className="bg-white border-gray-200">
            <CardHeader>
              <Heart className="w-8 h-8 text-red-600 mb-2" />
              <CardTitle className="text-gray-900">24/7 Support</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-gray-600">
                Available anytime you need support, even outside counseling hours.
              </CardDescription>
            </CardContent>
          </Card>
          
          <Card className="bg-white border-gray-200">
            <CardHeader>
              <Clock className="w-8 h-8 text-blue-600 mb-2" />
              <CardTitle className="text-gray-900">Immediate Help</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-gray-600">
                Get coping strategies and resources without waiting for appointments.
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* Chatbot with spacing wrapper */}
        <div className="mb-12"> {/* Generous margin-bottom */}
          <Chatbot />
        </div>
      </div>

      {/* Optional footer spacing */}
      <div className="h-4"></div>
    </div>
  );
}