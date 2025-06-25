// components/courses/InstructorCard.jsx
export default function InstructorCard({ name, info, image }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
      <div className="text-center">
        <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden bg-gradient-to-br from-primary to-secondary">
          {image ? (
            <img
              src={image}
              alt={name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-white text-2xl font-bold">
              {name?.charAt(0).toUpperCase()}
            </div>
          )}
        </div>
        
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {name}
        </h3>
        
        <p className="text-sm text-gray-600 mb-4">
          Course Instructor
        </p>

        {info && (
          <p className="text-sm text-gray-600">
            {info}
          </p>
        )}
      </div>
    </div>
  );
}
