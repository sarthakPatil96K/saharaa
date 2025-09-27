import Header from '@/components/Header';
import MySupportRequests from '@/components/peer-support/MySupportRequests';

export default function MyRequestsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <MySupportRequests />
      </div>
    </div>
  );
}