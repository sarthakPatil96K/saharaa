'use client';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Star, Clock, Users, MessageCircle, Shield } from 'lucide-react';

// Define the interface for peer supporters
interface PeerSupporter {
  id: string;
  user: {
    name: string;
  };
  bio: string;
  specialties: string[];
  languages: string[];
  rating: number;
  reviewCount: number;
  isOnline: boolean;
  isAvailable: boolean;
  completedSessions: number;
}

interface SupportersListProps {
  onSelectSupporter: (supporter: PeerSupporter) => void;
  topic?: string;
}

export default function SupportersList({ onSelectSupporter, topic }: SupportersListProps) {
  const [supporters, setSupporters] = useState<PeerSupporter[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchSupporters();
  }, [topic]);

  const fetchSupporters = async () => {
    try {
      setIsLoading(true);
      const url = topic 
        ? `/api/peer-support/supporters?topic=${encodeURIComponent(topic)}`
        : '/api/peer-support/supporters';
      
      const response = await fetch(url);
      const data = await response.json();
      setSupporters(data.supporters || []);
    } catch (error) {
      console.error('Error fetching supporters:', error);
    } finally {
      setIsLoading(false);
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
        <h2 className="text-2xl font-bold text-gray-900">Available Peer Supporters</h2>
        <p className="text-gray-600 mt-2">
          Certified student volunteers ready to listen and support you
        </p>
        {topic && (
          <p className="text-sm text-blue-600 mt-1">
            Filtered for: <strong>{topic}</strong>
          </p>
        )}
      </div>

      {supporters.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900">No supporters available</h3>
            <p className="text-gray-600 mt-2">
              Check back later or try a different topic. Our volunteers have flexible schedules.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {supporters.map((supporter) => (
            <Card key={supporter.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      {supporter.user.name}
                      {supporter.isOnline && supporter.isAvailable && (
                        <span className="flex items-center gap-1 text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          Online
                        </span>
                      )}
                      <Shield className="w-4 h-4 text-blue-600" />
                    </CardTitle>
                    <CardDescription>{supporter.bio}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {/* Rating */}
                <div className="flex items-center gap-2 text-sm">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="font-semibold">{supporter.rating.toFixed(1)}</span>
                  <span className="text-gray-500">({supporter.reviewCount} reviews)</span>
                </div>

                {/* Specialties */}
                <div>
                  <span className="text-sm font-medium">Specialties:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {supporter.specialties.slice(0, 3).map((specialty: string) => (
                      <span key={specialty} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Languages */}
                <div>
                  <span className="text-sm font-medium">Languages:</span>
                  <div className="flex gap-1 mt-1">
                    {supporter.languages.map((language: string) => (
                      <span key={language} className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
                        {language}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    <span>{supporter.completedSessions} sessions</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>Certified</span>
                  </div>
                </div>

                {/* Connect Button */}
                <Button
                  onClick={() => onSelectSupporter(supporter)}
                  disabled={!supporter.isAvailable}
                  className="w-full mt-2"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  {supporter.isAvailable ? 'Start Chat' : 'Currently Unavailable'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}