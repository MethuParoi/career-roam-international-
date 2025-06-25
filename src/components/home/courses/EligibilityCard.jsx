// components/courses/EligibilityCard.jsx
export default function EligibilityCard({ eligibility }) {
  if (!eligibility) return null;
  
  return (
    <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Eligibility</h3>
      <p className="text-gray-700">{eligibility}</p>
    </div>
  );
}
