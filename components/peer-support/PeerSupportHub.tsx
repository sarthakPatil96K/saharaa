'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import SupportRequestForm from './SupportRequestForm';
import SupportersList from './SupportersList';
import { MessageCircle, Users, Shield, Clock, Heart } from 'lucide-react';

type View = 'welcome' | 'request-form' | 'supporters-list';

export default function PeerSupportHub() {
  const [currentView, setCurrentView] = useState<View>('welcome');
  const [selectedTopic, setSelectedTopic] = useState<string>('');

  const quickTopics = [
    { icon: '📚', topic: 'Academic Stress', description: 'Exam pressure, time management' },
    { icon: '😰', topic: 'Anxiety', description: 'Worry, panic, social anxiety' },
    { icon: '😔', topic: 'Depression', description: 'Low mood, motivation issues' },
    { icon: '🏠', topic: 'Homesickness', description: 'Adjusting to college life' },
    { icon: '👥', topic: 'Relationship Issues', description: 'Friends, family, partners' },
    { icon: '💼', topic: 'Career Concerns', description: 'Future, internships, placements' },
  ];

  const handleTopicSelect = (topic: string) => {
    setSelectedTopic(topic);
    setCurrentView('supporters-list');
  };

  const handleRequestSuccess = () => {
    setCurrentView('welcome');
    alert('Your support request has been submitted! A volunteer will connect with you soon.');
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900">Peer Support Network</h1>
        <p className="text-xl text-gray-600 mt-4 max-w-3xl mx-auto">
          Connect with certified student volunteers who understand the challenges of college life.
          Everything is confidential and anonymous.
        </p>
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <Shield className="w-8 h-8 text-green-600 mb-2" />
            <CardTitle>Certified Volunteers</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              All supporters complete mental health first aid training and ongoing supervision.
            </CardDescription>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <Clock className="w-8 h-8 text-blue-600 mb-2" />
            <CardTitle>24/7 Availability</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Supporters available across different time zones for when you need someone.
            </CardDescription>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <Heart className="w-8 h-8 text-red-600 mb-2" />
            <CardTitle>Completely Free</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Peer support is always free. No costs, no insurance, no barriers.
            </CardDescription>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      {currentView === 'welcome' && (
        <Card>
          <CardHeader className="text-center">
            <CardTitle>How would you like to get support?</CardTitle>
            <CardDescription>
              Choose a topic or start with a general request
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Quick Topic Selection */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {quickTopics.map((item) => (
                <Button
                  key={item.topic}
                  variant="outline"
                  className="h-auto py-4 flex flex-col items-center justify-center gap-2 hover:bg-blue-50"
                  onClick={() => handleTopicSelect(item.topic)}
                >
                  <span className="text-2xl">{item.icon}</span>
                  <span className="font-semibold">{item.topic}</span>
                  <span className="text-xs text-gray-600">{item.description}</span>
                </Button>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 justify-center">
              <Button
                onClick={() => setCurrentView('request-form')}
                size="lg"
                className="flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                Custom Support Request
              </Button>
              <Button
                onClick={() => setCurrentView('supporters-list')}
                variant="outline"
                size="lg"
                className="flex items-center gap-2"
              >
                <Users className="w-4 h-4" />
                Browse All Supporters
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {currentView === 'request-form' && (
        <SupportRequestForm
          onSuccess={handleRequestSuccess}
          onCancel={() => setCurrentView('welcome')}
        />
      )}

      {currentView === 'supporters-list' && (
        <SupportersList
          onSelectSupporter={(supporter) => {
            // Start chat with selected supporter
            alert(`Starting chat with ${supporter.user.name}`);
            window.location.href = `/peer-support/chat/demo-${supporter.id}`;
          }}
          topic={selectedTopic}
        />
      )}

      {/* Safety Notice */}
      <Card className="bg-yellow-50 border-yellow-200">
        <CardContent className="p-6">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-yellow-600" />
            <div>
              <h4 className="font-semibold text-yellow-800">Safety First</h4>
              <p className="text-sm text-yellow-700">
                Peer supporters are trained students, not licensed professionals. 
                For immediate crisis support, please contact emergency services or call 988.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}