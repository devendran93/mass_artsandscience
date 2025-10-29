import { useState } from 'react';
import { motion as Motion,AnimatePresence } from 'framer-motion';

const App = () => {
  const [showAdmin, setShowAdmin] = useState(false);
  const [adminLoggedIn, setAdminLoggedIn] = useState(false);

  const [adminForm, setAdminForm] = useState({ username: '', password: '' });
  const [grievances, setGrievances] = useState([]);
  const [formData, setFormData] = useState({
    name: '', regNo: '', department: '', email: '', date: '',
    grievanceType: '', grievanceDetails: '',
  });

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleAdminChange = e => setAdminForm({ ...adminForm, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await fetch('https://masscollege.in/mass_artsandscience/backend/submit_grievance.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const text = await res.text();
      const data = JSON.parse(text);
      if (data.success) {
        alert('Grievance submitted successfully!');
        setFormData({ name: '', regNo: '', department: '', email: '', date: '', grievanceType: '', grievanceDetails: '' });
      } else {
        alert('Error: ' + data.message);
      }
    } catch (err) {
      console.error(err);
      alert('Submission failed. ' + err.message);
    }
  };

  const handleAdminLogin = async e => {
    e.preventDefault();
    if (adminForm.username === 'admin' && adminForm.password === 'grievanceadmin') {
      setAdminLoggedIn(true);

      try {
        const res = await fetch('https://masscollege.in/mass_artsandscience/backend/get_grievances.php');
        const data = await res.json();
        if (data.success) {
          setGrievances(data.grievances.map(g => ({
            ...g,
            submittedAt: new Date(g.created_at || g.date).toLocaleString(),
          })));
        } else {
          alert('Failed to fetch grievances: ' + data.message);
        }
      } catch (err) {
        console.error(err);
        alert('Error fetching grievances');
      }
    } else {
      alert('Invalid credentials');
    }
  };

  return (
    
    <div className="min-h-screen flex flex-col items-center  p-8">

      <div className="flex gap-8 mb-6">
        <button onClick={() => setShowAdmin(false)} className="px-6 py-3 bg-gradient-to-r from-sky-500 to-fuchsia-400 text-white rounded-xl shadow-md hover:scale-105 transform transition-all duration-300">
          Complaint Form
        </button>
        <button onClick={() => setShowAdmin(true)} className="px-6 py-3 bg-gradient-to-r from-rose-400 to-pink-500 text-white rounded-xl shadow-md hover:scale-105 transform transition-all duration-300">
          Admin Login
        </button>
      </div>

      <AnimatePresence mode="wait">
        {!showAdmin ? (
          <Motion.form
            key="complaint-form"
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
            onSubmit={handleSubmit}
            className="bg-gradient-to-br from-fuchsia-300 to-sky-200 p-8 rounded-2xl shadow-xl w-full max-w-xl space-y-6"
          >
            <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-emerald-500">Submit a Grievance Redressal</h2>
            {['name', 'regNo', 'department', 'email', 'date'].map(field => (
              <input
                key={field}
                name={field}
                type={field === 'email' ? 'email' : field === 'date' ? 'date' : 'text'}
                value={formData[field]}
                onChange={handleChange}
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                className="w-full border border-gray-200 bg-white p-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-400 transition duration-200"
                autoComplete="off"
                required
              />
            ))}
            <select
              name="grievanceType"
              value={formData.grievanceType}
              onChange={handleChange}
              className="w-full border border-gray-200 bg-white p-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-400 transition duration-200"
              autoComplete="off"
              required
            >
              <option value="" hidden>Select Grievance Type</option>
              <option value="college">College</option>
              <option value="technical">Technical</option>
              <option value="non-technical">Non-Technical</option>
              <option value="management">Management</option>
              <option value="staff">Staff</option>
            </select>
            <textarea
              name="grievanceDetails"
              value={formData.grievanceDetails}
              onChange={handleChange}
              placeholder="Grievance Detail"
              rows="4"
              className="w-full border border-gray-200 bg-white p-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-400 transition duration-200"
              autoComplete="off"
              required
            />
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-emerald-500 to-fuchsia-600 text-white py-3 rounded-xl hover:scale-105 transform transition-all duration-300"
            >
              Submit
            </button>
          </Motion.form>
        ) : (
          <Motion.div
            key="admin-form"
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="w-full max-w-2xl bg-gradient-to-br from-pink-100 to-rose-200 p-8 rounded-2xl shadow-xl"
          >
            {!adminLoggedIn ? (
              <form onSubmit={handleAdminLogin} className="space-y-6">
                <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-600">Admin Login</h2>
                <input
                  name="username"
                  value={adminForm.username}
                  onChange={handleAdminChange}
                  placeholder="Username"
                  className="w-full p-4 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-rose-400 transition duration-200"
                  autoComplete="off"
                  required
                />
                <input
                  name="password"
                  type="password"
                  value={adminForm.password}
                  onChange={handleAdminChange}
                  placeholder="Password"
                  className="w-full p-4 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-rose-400 transition duration-200"
                  autoComplete="off"
                  required
                />
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-rose-500 to-pink-600 text-white py-3 rounded-xl hover:scale-105 transform transition-all duration-300"
                >
                  Login
                </button>
              </form>
            ) : (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-emerald-500">
                    Submitted Grievances
                  </h2>
                  <button
                    onClick={() => {
                      setAdminLoggedIn(false);
                      setAdminForm({ username: '', password: '' });
                      setGrievances([]);
                    }}
                    className="px-4 py-2 bg-rose-500 hover:bg-rose-600 text-white rounded-xl shadow-md transition-all duration-300"
                  >
                    Logout
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full table-auto border-collapse text-sm rounded-xl overflow-hidden shadow-lg">
                    <thead className="bg-gradient-to-r from-sky-200 via-emerald-200 to-fuchsia-200 text-gray-800">
                      <tr>
                        {['Name', 'Reg No', 'Department', 'Type', 'Details', 'Date', 'Submitted At'].map((header, idx) => (
                          <th key={idx} className="px-4 py-3 text-left border-b border-gray-300 font-semibold">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {grievances.map((g, idx) => (
                        <tr
                          key={g.id}
                          className={`${
                            idx % 2 === 0 ? 'bg-sky-50' : 'bg-fuchsia-50'
                          } hover:bg-fuchsia-100 transition duration-200 text-gray-800`}
                        >
                          <td className="px-4 py-2 border-b">{g.name}</td>
                          <td className="px-4 py-2 border-b">{g.regno}</td>
                          <td className="px-4 py-2 border-b">{g.department}</td>
                          <td className="px-4 py-2 border-b">{g.grievanceType}</td>
                          <td className="px-4 py-2 border-b">{g.grievanceDetails}</td>
                          <td className="px-4 py-2 border-b">{g.date}</td>
                          <td className="px-4 py-2 border-b">{g.submittedAt}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
