

// import { useEffect, useState } from 'react';
// import { getStudents, deleteStudent } from '../api/student';
// import StudentCard from '../components/StudentCard';
// import { useNavigate } from 'react-router-dom';

// export default function StudentList() {
//   const [students, setStudents] = useState<any[]>([]);
//   const navigate = useNavigate();

//   const load = () => getStudents().then(res => setStudents(res.data));

//   useEffect(() => {
//     load();
//   }, []);

//   return (
//     <div className="min-h-screen bg-gray-100 p-8">
//       <div className="flex items-center justify-between mb-6">
//         <h1 className="text-3xl font-bold text-gray-800">Students</h1>
//         <button
//           onClick={() => navigate('/new')}
//           className="px-5 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
//         >
//           + New Student
//         </button>
//       </div>
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {students.map(s => (
//           <StudentCard
//             key={s.id}
//             student={s}
//             onEdit={() => navigate(`/edit/${s.id}`)}
//             onDelete={() => deleteStudent(s.id).then(load)}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }







import { useEffect, useState } from 'react';
import { getStudents, deleteStudent } from '../api/student';
import StudentCard from '../components/StudentCard';
import { useNavigate } from 'react-router-dom';

// Type definitions for the student data structure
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

export default function StudentList() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const load = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await getStudents();
      setStudents(res.data);
    } catch (err) {
      setError('Failed to load students');
      console.error('Error loading students:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (studentId: string) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await deleteStudent(studentId);
        await load(); // Reload the list
      } catch (err) {
        setError('Failed to delete student');
        console.error('Error deleting student:', err);
      }
    }
  };

  // Filter students based on status and search term
  const filteredStudents = students.filter(student => {
    const matchesStatus = filterStatus === 'all' || student.status === filterStatus;
    const matchesSearch = searchTerm === '' || 
      `${student.firstName} ${student.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.courses.some(course => course.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return matchesStatus && matchesSearch;
  });

  // Get unique statuses for filter dropdown
  const statuses = ['all', ...Array.from(new Set(students.map(s => s.status)))];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading students...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Students ({filteredStudents.length})
        </h1>
        <button
          onClick={() => navigate('/new')}
          className="px-5 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition duration-200"
        >
          + New Student
        </button>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )}

      {/* Search and Filter Controls */}
      <div className="mb-6 flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search by name or course..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {statuses.map(status => (
              <option key={status} value={status}>
                {status === 'all' ? 'All Statuses' : status.charAt(0).toUpperCase() + status.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Students Grid */}
      {filteredStudents.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-500 text-lg mb-4">
            {students.length === 0 ? 'No students found' : 'No students match your search criteria'}
          </div>
          {students.length === 0 && (
            <button
              onClick={() => navigate('/new')}
              className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition duration-200"
            >
              Add Your First Student
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStudents.map(student => (
            <StudentCard
              key={student.id}
              student={student}
              onEdit={() => navigate(`/edit/${student.id}`)}
              onDelete={() => handleDelete(student.id)}
              onView={() => navigate(`/student/${student.id}`)}
            />
          ))}
        </div>
      )}
    </div>
  );
}