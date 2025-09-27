import Header from '@/components/Header';
import GHQ12Assessment from '@/components/assessments/GHQ12Assessment';

export default function GHQ12Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <GHQ12Assessment />
      </div>
    </div>
  );
}