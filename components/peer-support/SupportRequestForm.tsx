'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

interface SupportRequestFormProps {
  onSuccess: () => void;
  onCancel: () => void;
}

const TOPICS = [
  'Academic Stress',
  'Exam Anxiety',
  'Time Management',
  'Homesickness',
  'Relationship Issues',
  'Career Concerns',
  'General Anxiety',
  'Depression',
  'Sleep Issues',
  'Other'
];

const URGENCY_LEVELS = [
  { value: 'LOW', label: 'Low - Just need someone to talk to', emoji: '💬' },
  { value: 'MEDIUM', label: 'Medium - Feeling stressed but safe', emoji: '😟' },
  { value: 'HIGH', label: 'High - Need urgent support', emoji: '😰' },
];

export default function SupportRequestForm({ onSuccess, onCancel }: SupportRequestFormProps) {
  const [formData, setFormData] = useState({
    topic: '',
    urgency: 'MEDIUM',
    description: '',
    languagePreference: 'English',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch('/api/peer-support/request', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to submit request');
      }

      onSuccess();
    } catch (error) {
      setError('Failed to submit request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isCrisisTopic = formData.topic.includes('Suicide') || formData.topic.includes('Self-Harm');

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Request Peer Support</CardTitle>
        <CardDescription>
          Connect with a certified student volunteer who understands what you're going through.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Topic Selection */}
          <div>
            <label className="block text-sm font-medium mb-2">What would you like to talk about?</label>
            <select
              value={formData.topic}
              onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-md"
              required
            >
              <option value="">Select a topic...</option>
              {TOPICS.map((topic: string) => (
                <option key={topic} value={topic}>{topic}</option>
              ))}
            </select>
          </div>

          {/* Urgency Level */}
          <div>
            <label className="block text-sm font-medium mb-2">How urgent is this?</label>
            <div className="space-y-2">
              {URGENCY_LEVELS.map((level) => (
                <label key={level.value} className="flex items-center space-x-3">
                  <input
                    type="radio"
                    name="urgency"
                    value={level.value}
                    checked={formData.urgency === level.value}
                    onChange={(e) => setFormData({ ...formData, urgency: e.target.value })}
                    className="text-blue-600"
                  />
                  <span className="text-lg">{level.emoji}</span>
                  <span>{level.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Tell us a bit more about what you're experiencing
            </label>
            <Textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="You can share as much or as little as you're comfortable with..."
              rows={4}
              className="w-full"
            />
          </div>

          {/* Language Preference */}
          <div>
            <label className="block text-sm font-medium mb-2">Language Preference</label>
            <select
              value={formData.languagePreference}
              onChange={(e) => setFormData({ ...formData, languagePreference: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-md"
            >
              <option value="English">English</option>
              <option value="Hindi">Hindi</option>
              <option value="Bilingual">English & Hindi</option>
            </select>
          </div>

          {/* Crisis Warning */}
          {isCrisisTopic && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-center gap-2 text-red-800 mb-2">
                <AlertCircle className="w-4 h-4" />
                <span className="font-semibold">Important Notice</span>
              </div>
              <p className="text-sm text-red-700">
                If you're experiencing thoughts of suicide or self-harm, please contact emergency 
                services immediately. Peer supporters are not crisis professionals.
              </p>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-yellow-800 text-sm">{error}</p>
            </div>
          )}

          {/* Buttons */}
          <div className="flex gap-4 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  Submit Request
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}