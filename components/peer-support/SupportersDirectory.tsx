'use client';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, Filter, Star, Users, Clock, MessageCircle, Languages } from 'lucide-react';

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

export default function SupportersDirectory() {
  const [supporters, setSupporters] = useState<PeerSupporter[]>([]);
  const [filteredSupporters, setFilteredSupporters] = useState<PeerSupporter[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('');

  const specialties = ['Academic Stress', 'Anxiety', 'Depression', 'Time Management', 'Relationship Issues', 'Career Concerns'];
  const languages = ['English', 'Hindi', 'Bilingual'];

  useEffect(() => {
    // Fetch supporters from API
    fetchSupporters();
  }, []);

  useEffect(() => {
    filterSupporters();
  }, [supporters, searchTerm, selectedSpecialty, selectedLanguage]);

  const fetchSupporters = async () => {
    try {
      const response = await fetch('/api/peer-support/supporters');
      const data = await response.json();
      setSupporters(data.supporters || []);
    } catch (error) {
      console.error('Error fetching supporters:', error);
    }
  };

  const filterSupporters = () => {
    let filtered = supporters;

    if (searchTerm) {
      filtered = filtered.filter(supporter =>
        supporter.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        supporter.bio.toLowerCase().includes(searchTerm.toLowerCase()) ||
        supporter.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    if (selectedSpecialty) {
      filtered = filtered.filter(supporter =>
        supporter.specialties.includes(selectedSpecialty)
      );
    }

    if (selectedLanguage) {
      filtered = filtered.filter(supporter =>
        supporter.languages.includes(selectedLanguage)
      );
    }

    setFilteredSupporters(filtered);
  };

  const startChat = (supporter: PeerSupporter) => {
    // In a real app, this would create a chat session and redirect
    alert(`Starting chat with ${supporter.user.name}`);
    window.location.href = `/peer-support/chat/demo-${supporter.id}`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900">Peer Supporters Directory</h1>
        <p className="text-xl text-gray-600 mt-4">
          Browse our certified student volunteers and find the right support for you
        </p>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="grid md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search supporters..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>

            {/* Specialty Filter */}
            <select
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
              className="p-2 border border-gray-300 rounded-md"
            >
              <option value="">All Specialties</option>
              {specialties.map(specialty => (
                <option key={specialty} value={specialty}>{specialty}</option>
              ))}
            </select>

            {/* Language Filter */}
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="p-2 border border-gray-300 rounded-md"
            >
              <option value="">All Languages</option>
              {languages.map(language => (
                <option key={language} value={language}>{language}</option>
              ))}
            </select>

            {/* Reset Filters */}
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm('');
                setSelectedSpecialty('');
                setSelectedLanguage('');
              }}
            >
              <Filter className="w-4 h-4 mr-2" />
              Reset Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Supporters Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {filteredSupporters.map((supporter) => (
          <Card key={supporter.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    {supporter.user.name}
                    {supporter.isOnline && (
                      <span className="flex items-center gap-1 text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        Online
                      </span>
                    )}
                  </CardTitle>
                  <CardDescription>{supporter.bio}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {/* Specialties */}
              <div>
                <span className="text-sm font-medium">Specialties:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {supporter.specialties.map(specialty => (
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
                  {supporter.languages.map(language => (
                    <span key={language} className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
                      {language}
                    </span>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500" />
                  <span>{supporter.rating}</span>
                  <span>({supporter.reviewCount})</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  <span>{supporter.completedSessions} sessions</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 pt-2">
                <Button
                  onClick={() => startChat(supporter)}
                  disabled={!supporter.isAvailable}
                  className="flex-1"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  {supporter.isAvailable ? 'Start Chat' : 'Unavailable'}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredSupporters.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900">No supporters found</h3>
            <p className="text-gray-600 mt-2">
              Try adjusting your filters or check back later for more availability.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}