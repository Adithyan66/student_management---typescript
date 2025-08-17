



// import { useState, useEffect } from 'react';
// import { createStudent, getStudent, updateStudent } from '../api/student';
// import { useParams, useNavigate } from 'react-router-dom';




// export default function StudentForm() {
//   const { id } = useParams<{ id: string }>();
//   const navigate = useNavigate();
//   const [form, setForm] = useState({
//     firstName: '',
//     lastName: '',
//     email: '',
//     enrolledDate: '',
//   });

//   useEffect(() => {
//     if (id) {
//       getStudent(id).then(res => {
//         const s = res.data;
//         setForm({
//           firstName: s.firstName,
//           lastName: s.lastName,
//           email: s.email,
//           enrolledDate: s.enrolledDate.split('T')[0],
//         });
//       });
//     }
//   }, [id]);

//   const handle = (e: React.ChangeEvent<HTMLInputElement>) =>
//     setForm({ ...form, [e.target.name]: e.target.value });

//   const submit = () => {
//     const payload = { ...form, enrolledDate: new Date(form.enrolledDate) };
//     const action = id ? updateStudent(id, payload) : createStudent(payload);
//     action.then(() => navigate('/'));
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 flex items-center justify-center p-8">
//       <div className="w-full max-w-lg bg-white shadow-lg rounded-lg p-6">
//         <h1 className="text-2xl font-bold mb-4 text-gray-800">
//           {id ? 'Edit' : 'New'} Student
//         </h1>
//         <div className="space-y-4">
//           {['firstName', 'lastName', 'email', 'enrolledDate'].map(field => (
//             <div key={field}>
//               <label className="block text-gray-700 mb-1 capitalize">
//                 {field.replace(/([A-Z])/g, ' $1')}
//               </label>
//               <input
//                 type={field === 'enrolledDate' ? 'date' : 'text'}
//                 name={field}
//                 value={form[field as keyof typeof form]}
//                 onChange={handle}
//                 className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
//               />
//             </div>
//           ))}
//         </div>
//         <div className="mt-6 flex justify-end space-x-2">
//           <button
//             onClick={() => navigate('/')}
//             className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={submit}
//             className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
//           >
//             {id ? 'Update' : 'Create'}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }







import { useState, useEffect } from 'react';
import { createStudent, getStudent, updateStudent } from '../api/student';
import { useParams, useNavigate } from 'react-router-dom';

// Type definitions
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

interface StudentFormData {
  firstName: string;
  lastName: string;
  courses: string[];
  totalWeeks: number;
  currentWeek: number;
  personal: Personal;
  imageUrl: string;
  status: string;
}

export default function StudentForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [form, setForm] = useState<StudentFormData>({
    firstName: '',
    lastName: '',
    courses: [],
    totalWeeks: 24,
    currentWeek: 1,
    personal: {
      dob: '',
      gender: '',
      phone: '',
      address: {
        street: '',
        city: '',
        state: '',
        zip: ''
      }
    },
    imageUrl: '',
    status: 'active'
  });

  const [courseInput, setCourseInput] = useState('');

  useEffect(() => {
    if (id) {
      setLoading(true);
      getStudent(id)
        .then(res => {
          const s = res.data;
          setForm({
            firstName: s.firstName,
            lastName: s.lastName,
            courses: s.courses,
            totalWeeks: s.totalWeeks,
            currentWeek: s.currentWeek,
            personal: {
              dob: s.personal.dob.split('T')[0], // Format date for input
              gender: s.personal.gender,
              phone: s.personal.phone,
              address: s.personal.address
            },
            imageUrl: s.imageUrl,
            status: s.status
          });
        })
        .catch(err => {
          setError('Failed to load student data');
          console.error(err);
        })
        .finally(() => setLoading(false));
    }
  }, [id]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    if (name.startsWith('address.')) {
      const addressField = name.split('.')[1];
      setForm(prev => ({
        ...prev,
        personal: {
          ...prev.personal,
          address: {
            ...prev.personal.address,
            [addressField]: value
          }
        }
      }));
    } else if (name.startsWith('personal.')) {
      const personalField = name.split('.')[1];
      setForm(prev => ({
        ...prev,
        personal: {
          ...prev.personal,
          [personalField]: value
        }
      }));
    } else {
      setForm(prev => ({
        ...prev,
        [name]: name === 'totalWeeks' || name === 'currentWeek' ? parseInt(value) || 0 : value
      }));
    }
  };

  const addCourse = () => {
    if (courseInput.trim() && !form.courses.includes(courseInput.trim())) {
      setForm(prev => ({
        ...prev,
        courses: [...prev.courses, courseInput.trim()]
      }));
      setCourseInput('');
    }
  };

  const removeCourse = (courseToRemove: string) => {
    setForm(prev => ({
      ...prev,
      courses: prev.courses.filter(course => course !== courseToRemove)
    }));
  };

  const handleSubmit = async () => {
    setError(null);
    setLoading(true);

    try {
      // Validate required fields
      if (!form.firstName.trim() || !form.lastName.trim() || !form.personal.phone.trim()) {
        throw new Error('Please fill in all required fields');
      }

      const payload = {
        ...form,
        personal: {
          ...form.personal,
          dob: new Date(form.personal.dob).toISOString()
        },
        weeksRemaining: form.totalWeeks - form.currentWeek
      };

      if (id) {
        await updateStudent(id, payload);
      } else {
        await createStudent(payload);
      }
      
      navigate('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save student');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading && id) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-8">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">
          {id ? 'Edit' : 'New'} Student
        </h1>

        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Basic Information */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-800 border-b pb-2">Basic Information</h2>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-2 font-medium">
                  First Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={form.firstName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2 font-medium">
                  Last Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={form.lastName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 mb-2 font-medium">Image URL</label>
              <input
                type="url"
                name="imageUrl"
                value={form.imageUrl}
                onChange={handleInputChange}
                placeholder="https://example.com/image.jpg"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2 font-medium">Status</label>
              <select
                name="status"
                value={form.status}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="completed">Completed</option>
                <option value="paused">Paused</option>
              </select>
            </div>

            {/* Courses */}
            <div>
              <label className="block text-gray-700 mb-2 font-medium">Courses</label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={courseInput}
                  onChange={(e) => setCourseInput(e.target.value)}
                  placeholder="Enter course name"
                  className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addCourse())}
                />
                <button
                  type="button"
                  onClick={addCourse}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {form.courses.map((course, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                  >
                    {course}
                    <button
                      type="button"
                      onClick={() => removeCourse(course)}
                      className="ml-2 text-blue-600 hover:text-blue-800"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* Progress */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-2 font-medium">Total Weeks</label>
                <input
                  type="number"
                  name="totalWeeks"
                  value={form.totalWeeks}
                  onChange={handleInputChange}
                  min="1"
                  max="52"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2 font-medium">Current Week</label>
                <input
                  type="number"
                  name="currentWeek"
                  value={form.currentWeek}
                  onChange={handleInputChange}
                  min="1"
                  max={form.totalWeeks}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
            </div>
          </div>

          {/* Personal Information */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-800 border-b pb-2">Personal Information</h2>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-2 font-medium">Date of Birth</label>
                <input
                  type="date"
                  name="personal.dob"
                  value={form.personal.dob}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2 font-medium">Gender</label>
                <select
                  name="personal.gender"
                  value={form.personal.gender}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                  <option value="Prefer not to say">Prefer not to say</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-gray-700 mb-2 font-medium">
                Phone <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="personal.phone"
                value={form.personal.phone}
                onChange={handleInputChange}
                placeholder="+91-9876543210"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              />
            </div>

            {/* Address */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-700">Address</h3>
              <div>
                <label className="block text-gray-700 mb-2">Street</label>
                <input
                  type="text"
                  name="address.street"
                  value={form.personal.address.street}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">City</label>
                  <input
                    type="text"
                    name="address.city"
                    value={form.personal.address.city}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">State</label>
                  <input
                    type="text"
                    name="address.state"
                    value={form.personal.address.state}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>
              </div>
              <div>
                <label className="block text-gray-700 mb-2">ZIP Code</label>
                <input
                  type="text"
                  name="address.zip"
                  value={form.personal.address.zip}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition duration-200"
            disabled={loading}
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition duration-200 disabled:opacity-50"
          >
            {loading ? 'Saving...' : (id ? 'Update' : 'Create')} Student
          </button>
        </div>
      </div>
    </div>
  );
}