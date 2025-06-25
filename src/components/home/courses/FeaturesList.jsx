// components/courses/FeaturesList.jsx
export default function FeaturesList({ features }) {
  if (!features || features.length === 0) return null;
  
  return (
    <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Features</h3>
      <div className="space-y-3">
        {features.map((feature, index) => (
          <div key={index} className="flex items-center">
            <div className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0"></div>
            <span className="text-gray-700">{feature}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
