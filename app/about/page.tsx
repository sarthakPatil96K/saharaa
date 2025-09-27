import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">About SAHARA</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            SAHARA was created with a simple but powerful mission: to ensure no student faces mental health challenges alone.
          </p>
        </section>

        {/* Mission Section */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-12">
          <h2 className="text-3xl font-bold mb-6 text-center">Our Mission</h2>
          <p className="text-lg text-gray-700 mb-6">
            We believe that mental health support should be accessible, understanding, and tailored to the unique challenges students face. SAHARA provides a comprehensive platform where students can find peer support, professional resources, and tools to manage their mental wellness.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="text-center">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🔒</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Safe & Confidential</h3>
              <p className="text-gray-600">Your privacy and safety are our top priorities.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">👥</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Peer-to-Peer Support</h3>
              <p className="text-gray-600">Connect with fellow students who understand your experiences.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">💼</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Professional Resources</h3>
              <p className="text-gray-600">Access to qualified mental health professionals.</p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to Get Support?</h2>
          <div className="space-x-4">
            <Link href="/get-help">
              <Button size="lg">Get Help Now</Button>
            </Link>
            <Link href="/support">
              <Button variant="outline" size="lg">Learn About Support</Button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}