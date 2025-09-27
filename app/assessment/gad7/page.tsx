import Header from '@/components/Header';
import GAD7Assessment from '@/components/assessments/GAD7Assessment';

export default function GAD7Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <GAD7Assessment />
      </div>
    </div>
  );
}