import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function GetSupport() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Get the Support You Need</h1>
        <p className="text-xl text-gray-600 mb-12">
          Choose how you'd like to receive support. All options are confidential and tailored for students.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="text-5xl mb-4">👤</div>
            <h3 className="text-2xl font-semibold mb-4">Individual Support</h3>
            <p className="text-gray-600 mb-6">One-on-one help tailored to your specific needs.</p>
            <div className="space-y-3">
              <Link href="/counseling">
                <Button className="w-full">Professional Counseling</Button>
              </Link>
              <Link href="/peer-support">
                <Button variant="outline" className="w-full">Peer Support</Button>
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="text-5xl mb-4">🛠️</div>
            <h3 className="text-2xl font-semibold mb-4">Self-Guided Tools</h3>
            <p className="text-gray-600 mb-6">Resources and tools you can use at your own pace.</p>
            <div className="space-y-3">
              <Link href="/assessment">
                <Button className="w-full">Mental Health Assessment</Button>
              </Link>
              <Link href="/resources">
                <Button variant="outline" className="w-full">Resource Library</Button>
              </Link>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold mb-4">Not Sure Where to Start?</h2>
          <p className="text-gray-600 mb-6">Take our 2-minute assessment to find the best support option for you.</p>
          <Link href="/assessment">
            <Button size="lg">Take Quick Assessment</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}