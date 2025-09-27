import Header from '@/components/Header';
import WellnessAssessment from '@/components/assessments/WellnessAssessment';

export default function WellnessPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <WellnessAssessment />
      </div>
    </div>
  );
}