// type Props = {
//   student: any;
//   onEdit: () => void;
//   onDelete: () => void;
// };

// export default function StudentCard({ student, onEdit, onDelete }: Props) {
//   return (
//     <div style={{ border: "1px solid #ccc", padding: 8, margin: 8 }}>
//       <h2>{student.firstName} {student.lastName}</h2>
//       <p>Email: {student.email}</p>
//       <button onClick={onEdit}>Edit</button>{" "}
//       <button onClick={onDelete}>Delete</button>
//     </div>
//   );
// }


// type Props = {
//   student: any;
//   onEdit: () => void;
//   onDelete: () => void;
// };

// export default function StudentCard({ student, onEdit, onDelete }: Props) {
//   return (
//     <div className="bg-white shadow-md rounded-lg p-6 flex flex-col space-y-4">
//       <h2 className="text-xl font-semibold text-gray-800">
//         {student.firstName} {student.lastName}
//       </h2>
//       <p className="text-gray-600">
//         <span className="font-medium">Email:</span> {student.email}
//       </p>
//       <div className="mt-auto flex space-x-2">
//         <button
//           onClick={onEdit}
//           className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
//         >
//           Edit
//         </button>
//         <button
//           onClick={onDelete}
//           className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
//         >
//           Delete
//         </button>
//       </div>
//     </div>
//   );
// }






// Type definitions matching your data structure
interface Address {
  street: string;
  city: string;
  state: string;
  zip: string;
}

interface Personal {
  dob: string;
  gender: string;
  phone: string;
  address: Address;
}

interface Performance {
  week: number;
  score: number;
  feedback: string;
  reviewer: string;
}

interface Student {
  id: string;
  firstName: string;
  lastName: string;
  courses: string[];
  totalWeeks: number;
  currentWeek: number;
  weeksRemaining: number;
  personal: Personal;
  performance: Performance[];
  imageUrl: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

type Props = {
  student: Student;
  onEdit: () => void;
  onDelete: () => void;
  onView?: () => void;
};

export default function StudentCard({ student, onEdit, onDelete, onView }: Props) {
  // Calculate progress percentage
  const progressPercentage = Math.round((student.currentWeek / student.totalWeeks) * 100);
  
  // Get latest performance score
  const latestPerformance = student.performance.length > 0 
    ? student.performance[student.performance.length - 1] 
    : null;

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'inactive':
        return 'bg-red-100 text-red-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      case 'paused':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-200">
      {/* Header with student image and basic info */}
      <div className="p-6">
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center overflow-hidden">
            {student.imageUrl ? (
              <img 
                src={student.imageUrl} 
                alt={`${student.firstName} ${student.lastName}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  // Fallback to initials if image fails to load
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  target.nextElementSibling!.classList.remove('hidden');
                }}
              />
            ) : null}
            <div className={`text-lg font-semibold text-gray-600 ${student.imageUrl ? 'hidden' : ''}`}>
              {student.firstName.charAt(0)}{student.lastName.charAt(0)}
            </div>
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-gray-800">
              {student.firstName} {student.lastName}
            </h2>
            <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(student.status)}`}>
              {student.status.charAt(0).toUpperCase() + student.status.slice(1)}
            </span>
          </div>
        </div>

        {/* Contact Info */}
        <div className="space-y-2 mb-4">
          <p className="text-sm text-gray-600">
            <span className="font-medium">Phone:</span> {student.personal.phone}
          </p>
          <p className="text-sm text-gray-600">
            <span className="font-medium">Location:</span> {student.personal.address.city}, {student.personal.address.state}
          </p>
          <p className="text-sm text-gray-600">
            <span className="font-medium">Gender:</span> {student.personal.gender}
          </p>
        </div>

        {/* Courses */}
        <div className="mb-4">
          <p className="text-sm font-medium text-gray-700 mb-2">Enrolled Courses:</p>
          <div className="flex flex-wrap gap-2">
            {student.courses.map((course, index) => (
              <span 
                key={index}
                className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full font-medium"
              >
                {course}
              </span>
            ))}
          </div>
        </div>

        {/* Progress */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">Progress</span>
            <span className="text-sm text-gray-600">
              Week {student.currentWeek} of {student.totalWeeks}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>{progressPercentage}% Complete</span>
            <span>{student.weeksRemaining} weeks remaining</span>
          </div>
        </div>

        {/* Latest Performance */}
        {latestPerformance && (
          <div className="mb-4 p-3 bg-gray-50 rounded-lg">
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm font-medium text-gray-700">Latest Score</span>
              <span className={`text-sm font-bold ${
                latestPerformance.score >= 80 ? 'text-green-600' : 
                latestPerformance.score >= 60 ? 'text-yellow-600' : 'text-red-600'
              }`}>
                {latestPerformance.score}/100
              </span>
            </div>
            <p className="text-xs text-gray-600 mb-1">
              Week {latestPerformance.week} • Reviewed by {latestPerformance.reviewer}
            </p>
            <p className="text-xs text-gray-700 italic">
              "{latestPerformance.feedback}"
            </p>
          </div>
        )}

        {/* Dates */}
        <div className="text-xs text-gray-500 mb-4">
          <p>Joined: {formatDate(student.createdAt)}</p>
          <p>Updated: {formatDate(student.updatedAt)}</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-6 py-4 bg-gray-50 border-t flex space-x-2">
        <button
          onClick={onEdit}
          className="flex-1 px-3 py-2 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition duration-200"
        >
          Edit
        </button>
        <button
          onClick={onDelete}
          className="flex-1 px-3 py-2 bg-red-500 text-white text-sm rounded hover:bg-red-600 transition duration-200"
        >
          Delete
        </button>
      </div>
    </div>
  );
}