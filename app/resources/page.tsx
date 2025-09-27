import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Resources() {
  const resources = [
    {
      category: "Self-Help Guides",
      items: ["Coping with Anxiety", "Managing Depression", "Stress Management", "Sleep Improvement"]
    },
    {
      category: "Video Resources",
      items: ["Mindfulness Meditation", "Breathing Exercises", "Yoga for Stress Relief", "Study Techniques"]
    },
    {
      category: "Audio Resources",
      items: ["Guided Relaxation", "Sleep Stories", "Anxiety Relief Sounds", "Focus Music"]
    },
    {
      category: "Crisis Resources",
      items: ["Emergency Contacts", "Crisis Text Line", "Suicide Prevention", "Local Help Centers"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      
      <div className="max-w-6xl mx-auto px-4 py-12">
        <section className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Resources Hub</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Access evidence-based mental health resources, tools, and educational materials.
          </p>
        </section>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {resources.map((resource, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-2xl font-semibold mb-4 text-primary-600">{resource.category}</h3>
              <ul className="space-y-2">
                {resource.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-center">
                    <span className="w-2 h-2 bg-primary-500 rounded-full mr-3"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <section className="bg-white rounded-lg shadow-md p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Need Immediate Help?</h2>
          <p className="text-gray-600 mb-6">If you're in crisis, don't wait. Reach out for immediate support.</p>
          <div className="space-x-4">
            <Button size="lg">Call Crisis Line: 988</Button>
            <Link href="/get-help">
              <Button variant="outline" size="lg">Get Help Now</Button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}