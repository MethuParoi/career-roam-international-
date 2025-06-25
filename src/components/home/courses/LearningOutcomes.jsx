// components/courses/LearningOutcomes.jsx
import { CheckCircle } from 'lucide-react';

export default function LearningOutcomes({ learnings }) {
  if (!learnings || learnings.length === 0) return null;
  
  return (
    <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">What You'll Learn</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {learnings.map((learning, index) => (
          <div key={index} className="flex items-start">
            <CheckCircle className="h-5 w-5 text-accent mt-0.5 mr-3 flex-shrink-0" />
            <span className="text-gray-700">{learning}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
