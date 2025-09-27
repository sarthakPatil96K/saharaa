'use client';
import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Send, User, Bot, Phone, Video, Star, Shield } from 'lucide-react';

interface Message {
  id: string;
  content: string;
  sender: 'student' | 'supporter';
  timestamp: Date;
}

interface LiveChatInterfaceProps {
  chatId: string;
}

export default function LiveChatInterface({ chatId }: LiveChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isConnected, setIsConnected] = useState(true);
  const [supporterInfo, setSupporterInfo] = useState({
    name: 'Priya Sharma',
    specialty: 'Academic Stress & Anxiety',
    rating: 4.8,
    isOnline: true
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Sample initial messages
  useEffect(() => {
    setMessages([
      {
        id: '1',
        content: "Hi! I'm Priya, your peer supporter. I'm here to listen and support you. What would you like to talk about today?",
        sender: 'supporter',
        timestamp: new Date(Date.now() - 300000)
      },
      {
        id: '2', 
        content: "Hi Priya, I've been feeling really stressed about my upcoming exams.",
        sender: 'student',
        timestamp: new Date(Date.now() - 240000)
      },
      {
        id: '3',
        content: "I understand exam stress can be overwhelming. Many students feel this way. Could you tell me more about what specifically is causing the stress?",
        sender: 'supporter',
        timestamp: new Date(Date.now() - 180000)
      }
    ]);
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const message: Message = {
      id: Date.now().toString(),
      content: newMessage,
      sender: 'student',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, message]);
    setNewMessage('');

    // Simulate supporter response after 2 seconds
    setTimeout(() => {
      const responses = [
        "I understand how that can be stressful. Have you tried breaking your study material into smaller sections?",
        "That sounds challenging. Many students find it helpful to create a study schedule.",
        "Thank you for sharing that. It takes courage to talk about these feelings.",
        "I'm here to listen. Would you like to explore some coping strategies together?"
      ];
      
      const response: Message = {
        id: (Date.now() + 1).toString(),
        content: responses[Math.floor(Math.random() * responses.length)],
        sender: 'supporter',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, response]);
    }, 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const endChat = () => {
    if (confirm('Are you sure you want to end this chat?')) {
      // In a real app, this would update the chat status in the database
      alert('Chat ended. Thank you for the conversation!');
      window.location.href = '/peer-support';
    }
  };

  return (
    <div className="space-y-6">
      {/* Chat Header */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-blue-600" />
                </div>
                {supporterInfo.isOnline && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                )}
              </div>
              <div>
                <CardTitle className="flex items-center gap-2">
                  {supporterInfo.name}
                  <Shield className="w-4 h-4 text-green-600" />
                </CardTitle>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span>{supporterInfo.specialty}</span>
                  <span>•</span>
                  <Star className="w-3 h-3 text-yellow-500 fill-current" />
                  <span>{supporterInfo.rating}</span>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Phone className="w-4 h-4 mr-2" />
                Voice Call
              </Button>
              <Button variant="outline" size="sm">
                <Video className="w-4 h-4 mr-2" />
                Video Call
              </Button>
              <Button variant="outline" size="sm" onClick={endChat}>
                End Chat
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Chat Messages */}
      <Card className="h-[500px] flex flex-col">
        <CardContent className="flex-1 p-0">
          <div className="h-full flex flex-col">
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${
                    message.sender === 'student' ? 'flex-row-reverse' : 'flex-row'
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.sender === 'student' 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-green-100 text-green-600'
                    }`}
                  >
                    {message.sender === 'student' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>
                  
                  <div
                    className={`max-w-[70%] rounded-lg p-3 ${
                      message.sender === 'student'
                        ? 'bg-blue-600 text-white rounded-br-none'
                        : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none'
                    }`}
                  >
                    <div className="whitespace-pre-wrap">{message.content}</div>
                    <div className={`text-xs mt-1 ${
                      message.sender === 'student' ? 'text-blue-200' : 'text-gray-500'
                    }`}>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="border-t bg-white p-4">
              <div className="flex gap-2">
                <Input
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message here..."
                  className="flex-1"
                />
                <Button 
                  onClick={handleSendMessage} 
                  disabled={!newMessage.trim()}
                  size="icon"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                This chat is confidential. Your supporter is a trained student volunteer.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Safety Notice */}
      <Card className="bg-yellow-50 border-yellow-200">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-yellow-600" />
            <div>
              <h4 className="font-semibold text-yellow-800">Important Safety Notice</h4>
              <p className="text-sm text-yellow-700">
                Peer supporters are trained students, not licensed professionals. 
                If you're in crisis, please contact emergency services or call 988 immediately.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}