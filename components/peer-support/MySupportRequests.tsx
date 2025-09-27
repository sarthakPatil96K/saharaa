'use client';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Clock, User, MessageCircle, CheckCircle, XCircle } from 'lucide-react';

interface SupportRequest {
  id: string;
  topic: string;
  status: 'PENDING' | 'MATCHED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  createdAt: string;
  matchedAt?: string;
  supporter?: {
    name: string;
  };
}

export default function MySupportRequests() {
  const [requests, setRequests] = useState<SupportRequest[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching requests
    setTimeout(() => {
      setRequests([
        {
          id: '1',
          topic: 'Academic Stress',
          status: 'IN_PROGRESS',
          createdAt: '2024-01-15T10:30:00Z',
          matchedAt: '2024-01-15T10:35:00Z',
          supporter: { name: 'Priya Sharma' }
        },
        {
          id: '2',
          topic: 'Anxiety Management',
          status: 'COMPLETED',
          createdAt: '2024-01-10T14:20:00Z',
          matchedAt: '2024-01-10T14:25:00Z',
          supporter: { name: 'Rahul Kumar' }
        },
        {
          id: '3',
          topic: 'Time Management',
          status: 'PENDING',
          createdAt: '2024-01-20T09:15:00Z'
        }
      ]);
      setIsLoading(false);
    }, 1000);
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'IN_PROGRESS':
        return <Clock className="w-4 h-4 text-blue-600" />;
      case 'PENDING':
        return <Clock className="w-4 h-4 text-yellow-600" />;
      case 'CANCELLED':
        return <XCircle className="w-4 h-4 text-red-600" />;
      default:
        return <Clock className="w-4 h-4 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return 'bg-green-100 text-green-800';
      case 'IN_PROGRESS':
        return 'bg-blue-100 text-blue-800';
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-800';
      case 'CANCELLED':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900">My Support Requests</h1>
        <p className="text-xl text-gray-600 mt-4">
          Track your peer support sessions and requests
        </p>
      </div>

      {requests.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <MessageCircle className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900">No support requests yet</h3>
            <p className="text-gray-600 mt-2">
              When you request peer support, your sessions will appear here.
            </p>
            <Button className="mt-4" onClick={() => window.location.href = '/peer-support'}>
              Request Support
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {requests.map((request) => (
            <Card key={request.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-semibold">{request.topic}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                        {request.status.replace('_', ' ')}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(request.createdAt).toLocaleDateString()}</span>
                      </div>
                      
                      {request.supporter && (
                        <div className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          <span>With {request.supporter.name}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {getStatusIcon(request.status)}
                    
                    {request.status === 'IN_PROGRESS' && request.supporter && (
                      <Button size="sm">
                        <MessageCircle className="w-4 h-4 mr-2" />
                        Continue Chat
                      </Button>
                    )}
                    
                    {request.status === 'PENDING' && (
                      <Button variant="outline" size="sm">
                        Cancel Request
                      </Button>
                    )}
                  </div>
                </div>

                {request.status === 'COMPLETED' && (
                  <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">
                      Session completed on {new Date(request.matchedAt!).toLocaleDateString()}
                    </p>
                    <Button variant="outline" size="sm" className="mt-2">
                      View Session Summary
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold mb-2">Need Immediate Support?</h3>
            <p className="text-sm text-gray-600 mb-4">
              Connect with an available supporter right now
            </p>
            <Button className="w-full">
              <MessageCircle className="w-4 h-4 mr-2" />
              Find Available Supporters
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold mb-2">New Support Request</h3>
            <p className="text-sm text-gray-600 mb-4">
              Submit a new request for specific support needs
            </p>
            <Button variant="outline" className="w-full">
              Create New Request
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}