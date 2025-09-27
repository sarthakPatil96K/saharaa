import Header from '@/components/Header';
import PHQ9Assessment from '@/components/assessments/PHQ9Assessment';

export default function PHQ9Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <PHQ9Assessment />
      </div>
    </div>
  );
}