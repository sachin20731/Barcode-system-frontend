// import React, { useState } from 'react';
// import Sidebar from '../components/Sidebar';
// import Footer from '../components/Footer';
// import CreateUserForm from '../components/CreateUserForm';
// import img1 from '../assets/dashboard.png';

// function UserManageFirst() {
//   const [showForm, setShowForm] = useState(false);

//   // example user data
//   const [users, setUsers] = useState([
//     { id: 1, name: "John Doe", role: "Admin", email: "john@gmail.com" },
//     { id: 2, name: "Jane Smith", role: "User", email: "jane@gmail.com" },
//   ]);

//   return (
//     <div className="flex h-screen">
//       {/* Sidebar */}
//       <div className="w-64 bg-gray-800 text-white">
//         <Sidebar />
//       </div>

//       {/* Right column */}
//       <div className="flex flex-col flex-1 overflow-hidden">
//         <main className="flex-1 overflow-y-auto p-6 bg-gray-100 space-y-6">
//           {/* NAVBAR */}
//           <nav className="w-full bg-white shadow-md p-4 flex items-center justify-between rounded-2xl">
//             <div className="flex items-center space-x-3">
//               <img src={img1} className="w-9 h-9" alt="icon" />
//               <div>
//                 <h2 className="font-semibold text-lg leading-4">Dashboard</h2>
//                 <span className="text-xs text-gray-500">Manage user and  roles, and control access permissions.</span>
//               </div>
//             </div>
//             <div className="text-center">
//               <div className="text-sm font-medium">{new Date().toLocaleDateString()}</div>
//               <div className="text-xs text-gray-500">{new Date().toLocaleTimeString()}</div>
//             </div>
//             <div className="flex items-center space-x-2 bg-gray-200 py-2 px-3 rounded-md">
//               <img
//                 src="https://img.icons8.com/fluency/48/admin-settings-male.png"
//                 className="w-6 h-6"
//                 alt="user"
//               />
//               <span className="text-sm font-medium">Admin</span>
//             </div>
//           </nav>

//           {/* Add New User Button */}
//           <div className="flex justify-end">
//             <button
//               className="px-4 py-2 bg-blue-600 text-white rounded-md"
//               onClick={() => setShowForm(true)}
//             >
//               Add New User
//             </button>
//           </div>

//           {/* Create User Form (popup style) */}
//           {showForm && (
//             <div className="bg-white p-4 rounded-md shadow-md">
//               <CreateUserForm
//                 onSave={(user) => {
//                   console.log('Saved:', user);
//                   setUsers([...users, { id: users.length + 1, ...user }]);
//                   setShowForm(false);
//                 }}
//                 onCancel={() => setShowForm(false)}
//               />
//             </div>
//           )}

//           {/* USERS TABLE */}
//           <div className="bg-white p-4 rounded-md shadow-sm overflow-auto">
//             <table className="min-w-full">
//               <thead>
//                 <tr>
//                   <th className="px-3 py-2 text-left">ID</th>
//                   <th className="px-3 py-2 text-left">Name</th>
//                   <th className="px-3 py-2 text-left">Email</th>
//                   <th className="px-3 py-2 text-left">Role</th>
//                   <th className="px-3 py-2 text-center">Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {users.map((u) => (
//                   <tr key={u.id} className="border-t">
//                     <td className="px-3 py-2">{u.id}</td>
//                     <td className="px-3 py-2">{u.name}</td>
//                     <td className="px-3 py-2">{u.email}</td>
//                     <td className="px-3 py-2">{u.role}</td>
//                     <td className="px-3 py-2 flex justify-center space-x-2">
//                       <button className="text-blue-500">View</button>
//                       <button className="text-yellow-500">Edit</button>
//                       <button className="text-red-500">Delete</button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </main>

//         <div className="sticky bottom-0 bg-white border-t shadow-sm">
//           <Footer />
//         </div>
//       </div>
//     </div>
//   );
// }

// export default UserManageFirst;




// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import Sidebar from '../components/Sidebar';
// import Footer from '../components/Footer';
// import CreateUserForm from '../components/CreateUserForm';
// import img1 from '../assets/group.png';

// function UserManageFirst() {
//   const [showForm, setShowForm] = useState(false);
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     async function fetchUsers() {
//       try {
//         const res = await axios.get("http://localhost:8080/api/users/all");
//         setUsers(res.data);
//       } catch (err) {
//         setError("Failed to fetch users");
//       } finally {
//         setLoading(false);
//       }
//     }
//     fetchUsers();
//   }, []);

//   if (loading) return <p>Loading users...</p>;
//   if (error) return <p>{error}</p>;

//   return (
//     <div className="flex h-screen">
//       {/* Sidebar */}
//       <div className="w-64 bg-gray-800 text-white">
//         <Sidebar />
//       </div>

//       {/* Right column */}
//       <div className="flex flex-col flex-1 overflow-hidden">
//         <main className="flex-1 overflow-y-auto p-6 bg-gray-100 space-y-6">
//           {/* NAVBAR */}
//           <nav className="w-full bg-white shadow-md p-4 flex items-center justify-between rounded-2xl">
//             <div className="flex items-center space-x-3">
//               <img src={img1} className="w-9 h-9" alt="icon" />
//               <div>
//                 <h2 className="font-semibold text-lg leading-4">User Management</h2>
//                 <span className="text-xs text-gray-500">Manage user and roles, and control access permissions.</span>
//               </div>
//             </div>
//             <div className="text-center">
//               <div className="text-sm font-medium">{new Date().toLocaleDateString()}</div>
//               <div className="text-xs text-gray-500">{new Date().toLocaleTimeString()}</div>
//             </div>
//             <div className="flex items-center space-x-2 bg-gray-200 py-2 px-3 rounded-md">
//               <img
//                 src="https://img.icons8.com/fluency/48/admin-settings-male.png"
//                 className="w-6 h-6"
//                 alt="user"
//               />
//               <span className="text-sm font-medium">Admin</span>
//             </div>
//           </nav>

//           {/* Add New User Button */}
//           <div className="flex justify-end">
//             <button
//               className="px-4 py-2 bg-blue-600 text-white rounded-md"
//               onClick={() => setShowForm(true)}
//             >
//               Add New User
//             </button>
//           </div>

//           {/* Create User Form (popup style) */}
//           {showForm && (
//             <div className="bg-white p-4 rounded-md shadow-md">
//               <CreateUserForm
//                 onSave={(user) => {
//                   // Optionally refetch from backend here instead of just pushing local state
//                   setUsers([...users, { id: users.length + 1, ...user }]);
//                   setShowForm(false);
//                 }}
//                 onClose={() => setShowForm(false)} // Changed from onCancel to onClose
//               />
//             </div>
//           )}

//           {/* USERS TABLE */}
//           <div className="bg-white p-4 rounded-md shadow-md overflow-auto max-h-[600px]">
//   <table className="min-w-full table-auto border-collapse">
//     <thead className="bg-blue-600 text-white sticky top-0 z-10">
//       <tr>
//         <th className="px-4 py-3 text-left uppercase font-semibold text-sm">Emp ID</th>
//         <th className="px-4 py-3 text-left uppercase font-semibold text-sm">Username</th>
//         <th className="px-4 py-3 text-left uppercase font-semibold text-sm">Email</th>
//         <th className="px-4 py-3 text-left uppercase font-semibold text-sm">Phone</th>
//         <th className="px-4 py-3 text-left uppercase font-semibold text-sm">NIC</th>
//         <th className="px-4 py-3 text-left uppercase font-semibold text-sm">Role</th>
//         <th className="px-4 py-3 text-left uppercase font-semibold text-sm">Designation</th>
//         <th className="px-4 py-3 text-left uppercase font-semibold text-sm">Address</th>
//         <th className="px-4 py-3 text-left uppercase font-semibold text-sm">Password</th>
//       </tr>
//     </thead>
//     <tbody>
//       {users.map((user, idx) => (
//         <tr
//           key={user.id}
//           className={`border-b last:border-b-0 ${
//             idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'
//           } hover:bg-blue-100 transition-colors duration-200`}
//         >
//           <td className="px-4 py-3 whitespace-nowrap">{user.empNo || user.id}</td>
//           <td className="px-4 py-3 whitespace-nowrap">{user.username}</td>
//           <td className="px-4 py-3 whitespace-nowrap">{user.email}</td>
//           <td className="px-4 py-3 whitespace-nowrap">{user.phone}</td>
//           <td className="px-4 py-3 whitespace-nowrap">{user.nic}</td>
//           <td className="px-4 py-3 whitespace-nowrap">{user.role}</td>
//           <td className="px-4 py-3 whitespace-nowrap">{user.designation}</td>
//           <td className="px-4 py-3 whitespace-nowrap">{user.address}</td>
//           <td className="px-4 py-3 whitespace-nowrap font-mono">{user.password}</td>
//         </tr>
//       ))}
//     </tbody>
//   </table>
// </div>
//         </main>

//         <div className="sticky bottom-0 bg-white border-t shadow-sm">
//           <Footer />
//         </div>
//       </div>
//     </div>
//   );
// }

// export default UserManageFirst;





import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import CreateUserForm from '../components/CreateUserForm';
import { Eye, EyeOff, Clipboard, Eye as ViewIcon, Edit2, Trash2 } from 'lucide-react';
import img1 from '../assets/group.png';
import ViewDetailsPopup from '../components/ViewDetailsPopup';
import EditUser from '../components/EditUser';


function UserManageFirst() {
  const [showForm, setShowForm] = useState(false);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [visiblePasswords, setVisiblePasswords] = useState({});
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);              // <--- NEW
  const [viewPopupOpen, setViewPopupOpen] = useState(false);
  const [selectedUserDetails, setSelectedUserDetails] = useState(null);

  const [editPopupOpen, setEditPopupOpen] = useState(false);
  const [userToEdit, setUserToEdit] = useState(null);
  
// ---------------------------------------Api------------------------------------------------------------------------------------------------

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await axios.get("http://localhost:8080/api/users/all");
        setUsers(res.data);
      } catch (err) {
        // setError("Failed to fetch users");      meka change kara 
        setError(err);
      } finally {
        setLoading(false);
      }
    }
    fetchUsers();
  }, []);

  if (loading) return <p>Loading users...</p>;
  if (error) return <p>{error}</p>;


  const handleViewClick = async (id) => {
    try {
      const res = await axios.get(`http://localhost:8080/api/users/${id}`);
      setSelectedUserDetails(res.data);
      setViewPopupOpen(true);
    } catch (error) {
      console.error("Error fetching user:", error);
      alert("Failed to load user details");
    }
  };

  const handleEditClick = async (id) => {
  try {
    const res = await axios.get(`http://localhost:8080/api/users/${id}`);
    setUserToEdit(res.data);
    setEditPopupOpen(true);
  } catch (error) {
    console.error("Error fetching user:", error);
    alert("Failed to load user details for editing");
  }
};


// -------------------------------------------------------------------------------------------------------------------------------------------

  const togglePasswordVisibility = (id) => {
    setVisiblePasswords((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // NEW - handle copying and showing badge
  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(text)
      .then(() => {
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 1500);
      })
      .catch(() => console.error("Failed to copy"));
  };

  return (
    <div className="flex h-screen">
      <div className="w-64 bg-gray-800 text-white">
        <Sidebar />
      </div>
      <div className="flex flex-col flex-1 overflow-hidden">
        <main className="flex-1 overflow-y-auto p-6 bg-gray-100 space-y-6">

          {/* NAVBAR */}
          <nav className="w-full bg-white shadow-md p-4 flex items-center justify-between rounded-2xl">
            <div className="flex items-center space-x-3">
              <img src={img1} className="w-9 h-9" alt="icon" />
              <div>
                <h2 className="font-semibold text-lg leading-4">User Management</h2>
                <span className="text-xs text-gray-500">Manage user and roles</span>
              </div>
            </div>
            <div className="text-center">
              <div className="text-sm font-medium">{new Date().toLocaleDateString()}</div>
              <div className="text-xs text-gray-500">{new Date().toLocaleTimeString()}</div>
            </div>
            <div className="flex items-center space-x-2 bg-gray-200 py-2 px-3 rounded-md">
              <img
                src="https://img.icons8.com/fluency/48/settings.png"
                className="w-6 h-6"
                alt="settings"
              />
              <span className="text-sm font-medium">Settings</span>
            </div>
          </nav>

          {/* Add Button */}
          <div className="flex justify-end">
            <button
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
              onClick={() => setShowForm(true)}
            >
              Add New User
            </button>
          </div>

          {/* Popup Create Form */}
          {showForm && (
            <div className="fixed inset-0 z-50 flex bg-black/30 items-center justify-center backdrop-blur-sm">
              <CreateUserForm
                onSave={(user) => {
                  setUsers([...users, { id: users.length + 1, ...user }]);
                  setShowForm(false);
                }}
                onClose={() => setShowForm(false)}
              />
            </div>
          )}

          {/* USERS TABLE */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900">User List</h3>
              <p className="text-sm text-gray-500">Manage and view all registered users</p>
            </div>
            <div className="overflow-auto max-h-[600px]">
              <div className="overflow-x-auto">
                <table className="min-w-full table-auto border border-gray-300">
                  <thead className="bg-green-50 sticky top-0">
                    <tr>
                      {['Username','Email','Phone','NIC','Role','Designation','Address','Password','Action'].map(title => (
                        <th key={title} className="px-6 py-4 text-center text-xs font-semibold text-green-800 uppercase border border-gray-300">
                          {title}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {users.map((user) => (
                      <tr key={user.id}
                          className={`transition-all cursor-pointer ${selectedUserId === user.id ? 'bg-green-50 border-l-4 border-l-green-500' : 'bg-white hover:bg-gray-100'}`}
                          onClick={() => setSelectedUserId(user.id)}>
                        <td className="px-6 py-4 text-center border border-gray-300">{user.username}</td>
                        <td className="px-6 py-4 text-center border border-gray-300">{user.email}</td>
                        <td className="px-6 py-4 text-center border border-gray-300">{user.phone}</td>
                        <td className="px-6 py-4 text-center border border-gray-300">{user.nic}</td>
                        <td className="px-6 py-4 text-center border border-gray-300">
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${user.role === 'Admin' ? 'bg-red-100 text-red-800':'bg-gray-100 text-gray-800'}`}>
                            {user.role}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center border border-gray-300">{user.designation}</td>
                        <td className="px-6 py-4 text-center border border-gray-300 truncate">{user.address}</td>

                        {/* Password column */}
                        <td className="px-6 py-4 text-center border border-gray-300">
                          <div className="flex items-center justify-center space-x-2">
                            <span className="font-mono text-sm">{visiblePasswords[user.id] ? user.password : '•'.repeat(user.password?.length ?? 8)}</span>
                            <button
                              onClick={(e) => {e.stopPropagation(); togglePasswordVisibility(user.id);}}
                              className="p-1.5 rounded hover:bg-green-100">
                              {visiblePasswords[user.id] ? (<EyeOff size={16} className="text-green-600"/>) : (<Eye size={16} className="text-green-600"/>)}
                            </button>
                            <div className="relative">
                              <button
                                onClick={(e)=>{e.stopPropagation(); handleCopy(user.id,user.password);}}
                                className="p-1.5 rounded hover:bg-green-100">
                                <Clipboard size={16} className="text-green-600"/>
                              </button>
                              {copiedId === user.id && (
                                <span className="absolute top-0 left-full ml-1 bg-green-50 rounded px-2 py-0.5 text-xs text-green-600">Copied!</span>
                              )}
                            </div>
                          </div>
                        </td>

                        {/* Action buttons */}
                        <td className="px-6 py-4 text-center border border-gray-300">
                          <div className="flex justify-center space-x-2">
                            
                           <button
                              className="bg-blue-600 text-white text-xs px-3 py-1.5 rounded hover:bg-blue-700 flex items-center space-x-1"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleViewClick(user.id);
                              }}
                            >
                              <ViewIcon size={14} />
                              <span>View</span>
                            </button>

                            <button
                              className="bg-yellow-500 text-white text-xs px-3 py-1.5 rounded hover:bg-yellow-600 flex items-center space-x-1"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleEditClick(user.id);
                              }}
                            >
                              <Edit2 size={14} />
                              <span>Edit</span>
                            </button>

                            <button className="bg-red-600 text-white text-xs px-3 py-1.5 rounded hover:bg-red-700 flex items-center space-x-1">
                              <Trash2 size={14}/><span>Delete</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

              </div>
            </div>
          </div>
        </main>

        
        <ViewDetailsPopup
          isOpen={viewPopupOpen}
          onClose={() => setViewPopupOpen(false)}
          details={selectedUserDetails}
        />

          {/* Popup Edit Form */}
          {editPopupOpen && userToEdit && (
            <div className="fixed inset-0 z-50 flex bg-black/30 items-center justify-center backdrop-blur-sm">
              <EditUser
                userId={userToEdit.id}
                initialData={userToEdit}
                onSave={(updatedUser) => {
                  setUsers(users.map(u => u.id === updatedUser.id ? updatedUser : u));
                  setEditPopupOpen(false);
                  setUserToEdit(null);
                }}
                onClose={() => {
                  setEditPopupOpen(false);
                  setUserToEdit(null);
                }}
              />
            </div>
          )}

        <div className="sticky bottom-0 bg-white border-t shadow-sm">
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default UserManageFirst;











// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import Sidebar from './Sidebar';
// import Footer from './Footer';
// import CreateUserForm from './CreateUserForm';
// import { Eye, EyeOff, Clipboard, Eye as ViewIcon, Edit2, Trash2, Plus, Users as UsersIcon } from 'lucide-react';

// // Mock data for demonstration
// const mockUsers = [
//   {
//     id: 1,
//     empNo: 'EMP0001',
//     username: 'john_doe',
//     email: 'john.doe@company.com',
//     phone: '+1-555-0123',
//     nic: '123456789V',
//     role: 'Admin',
//     designation: 'Software Engineer',
//     address: '123 Main St, New York, NY 10001',
//     password: 'SecurePass123'
//   },
//   {
//     id: 2,
//     empNo: 'EMP0002',
//     username: 'jane_smith',
//     email: 'jane.smith@company.com',
//     phone: '+1-555-0124',
//     nic: '987654321V',
//     role: 'Manager',
//     designation: 'Project Manager',
//     address: '456 Oak Ave, Los Angeles, CA 90210',
//     password: 'MyPassword456'
//   },
//   {
//     id: 3,
//     empNo: 'EMP0003',
//     username: 'mike_wilson',
//     email: 'mike.wilson@company.com',
//     phone: '+1-555-0125',
//     nic: '456789123V',
//     role: 'User',
//     designation: 'QA Engineer',
//     address: '789 Pine St, Chicago, IL 60601',
//     password: 'TestPass789'
//   },
//   {
//     id: 4,
//     empNo: 'EMP0004',
//     username: 'sarah_davis',
//     email: 'sarah.davis@company.com',
//     phone: '+1-555-0126',
//     nic: '321654987V',
//     role: 'User',
//     designation: 'Business Analyst',
//     address: '321 Elm St, Houston, TX 77001',
//     password: 'AnalystPass321'
//   },
//   {
//     id: 5,
//     empNo: 'EMP0005',
//     username: 'alex_brown',
//     email: 'alex.brown@company.com',
//     phone: '+1-555-0127',
//     nic: '654321789V',
//     role: 'Supervisor',
//     designation: 'Designer',
//     address: '654 Maple Dr, Phoenix, AZ 85001',
//     password: 'DesignPass654'
//   }
// ];

// function UserManageFirst() {
//   const [showForm, setShowForm] = useState(false);
//   const [users, setUsers] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const [visiblePasswords, setVisiblePasswords] = useState<Record<number, boolean>>({});
//   const [selectedUserId, setSelectedUserId] = useState<number | null>(null);

//   useEffect(() => {
//     async function fetchUsers() {
//       try {
//         // Simulate API call
//         await new Promise(resolve => setTimeout(resolve, 1000));
//         setUsers(mockUsers);
//       } catch (err) {
//         setError("Failed to fetch users");
//       } finally {
//         setLoading(false);
//       }
//     }
//     fetchUsers();
//   }, []);

//   if (loading) {
//     return (
//       <div className="flex h-screen items-center justify-center">
//         <div className="flex items-center space-x-3">
//           <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
//           <p className="text-gray-600">Loading users...</p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="flex h-screen items-center justify-center">
//         <div className="text-center">
//           <div className="text-red-500 text-6xl mb-4">⚠️</div>
//           <p className="text-red-600 text-lg">{error}</p>
//         </div>
//       </div>
//     );
//   }

//   const togglePasswordVisibility = (id: number) => {
//     setVisiblePasswords((prev) => ({
//       ...prev,
//       [id]: !prev[id],
//     }));
//   };

//   const copyToClipboard = (text: string) => {
//     navigator.clipboard.writeText(text)
//       .then(() => {
//         // Create a temporary notification
//         const notification = document.createElement('div');
//         notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50 transition-all duration-300';
//         notification.textContent = 'Password copied to clipboard!';
//         document.body.appendChild(notification);
//         setTimeout(() => {
//           notification.remove();
//         }, 2000);
//       })
//       .catch(() => {
//         alert('Failed to copy!');
//       });
//   };

//   const handleDeleteUser = (userId: number, username: string) => {
//     if (window.confirm(`Are you sure you want to delete user "${username}"? This action cannot be undone.`)) {
//       setUsers(users.filter(user => user.id !== userId));
//       if (selectedUserId === userId) {
//         setSelectedUserId(null);
//       }
//     }
//   };

//   return (
//     <div className="flex h-screen bg-gray-50">
//       {/* Sidebar */}
//       <div className="w-64 bg-gray-800 text-white shadow-xl">
//         <Sidebar />
//       </div>

//       {/* Right column */}
//       <div className="flex flex-col flex-1 overflow-hidden">
//         <main className="flex-1 overflow-y-auto p-6 space-y-6">
//           {/* NAVBAR */}
//           <nav className="w-full bg-white shadow-lg p-6 flex items-center justify-between rounded-2xl border border-gray-100">
//             <div className="flex items-center space-x-4">
//               <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
//                 <UsersIcon className="w-6 h-6 text-white" />
//               </div>
//               <div>
//                 <h2 className="font-bold text-xl text-gray-900 leading-6">User Management</h2>
//                 <span className="text-sm text-gray-500">Manage users, roles, and control access permissions.</span>
//               </div>
//             </div>
//             <div className="text-center bg-gray-50 px-4 py-2 rounded-lg">
//               <div className="text-sm font-semibold text-gray-900">{new Date().toLocaleDateString()}</div>
//               <div className="text-xs text-gray-500">{new Date().toLocaleTimeString()}</div>
//             </div>
//             <div className="flex items-center space-x-3 bg-gradient-to-r from-gray-100 to-gray-200 py-3 px-4 rounded-xl shadow-sm">
//               <img
//                 src="https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&fit=crop"
//                 className="w-8 h-8 rounded-full object-cover border-2 border-white shadow-sm"
//                 alt="user"
//               />
//               <div>
//                 <span className="text-sm font-semibold text-gray-900">Admin</span>
//                 <div className="text-xs text-gray-500">Administrator</div>
//               </div>
//             </div>
//           </nav>

//           {/* Stats Cards */}
//           <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//             <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-sm text-gray-500">Total Users</p>
//                   <p className="text-2xl font-bold text-gray-900">{users.length}</p>
//                 </div>
//                 <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
//                   <UsersIcon className="w-5 h-5 text-blue-600" />
//                 </div>
//               </div>
//             </div>
//             <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-sm text-gray-500">Admins</p>
//                   <p className="text-2xl font-bold text-gray-900">{users.filter(u => u.role === 'Admin').length}</p>
//                 </div>
//                 <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
//                   <UsersIcon className="w-5 h-5 text-green-600" />
//                 </div>
//               </div>
//             </div>
//             <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-sm text-gray-500">Managers</p>
//                   <p className="text-2xl font-bold text-gray-900">{users.filter(u => u.role === 'Manager').length}</p>
//                 </div>
//                 <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
//                   <UsersIcon className="w-5 h-5 text-yellow-600" />
//                 </div>
//               </div>
//             </div>
//             <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-sm text-gray-500">Regular Users</p>
//                   <p className="text-2xl font-bold text-gray-900">{users.filter(u => u.role === 'User').length}</p>
//                 </div>
//                 <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
//                   <UsersIcon className="w-5 h-5 text-purple-600" />
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Add New User Button */}
//           <div className="flex justify-end">
//             <button
//               className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
//               onClick={() => setShowForm(true)}
//             >
//               <Plus className="w-5 h-5" />
//               <span className="font-medium">Add New User</span>
//             </button>
//           </div>

//           {/* Create User Form (popup style) */}
//           {showForm && (
//             <CreateUserForm
//               onSave={(user) => {
//                 setUsers([...users, { id: users.length + 1, ...user }]);
//                 setShowForm(false);
//               }}
//               onClose={() => setShowForm(false)}
//             />
//           )}

//           {/* USERS TABLE */}
//           <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
//             <div className="p-6 border-b border-gray-100">
//               <h3 className="text-lg font-semibold text-gray-900">User List</h3>
//               <p className="text-sm text-gray-500">Manage and view all registered users</p>
//             </div>
//             <div className="overflow-auto max-h-[600px]">
//               <table className="min-w-full table-auto">
//                 <thead className="bg-gradient-to-r from-green-50 to-emerald-50 sticky top-0 z-10">
//                   <tr>
//                     {['Emp ID', 'Username', 'Email', 'Phone', 'NIC', 'Role', 'Designation', 'Address', 'Password', 'Action'].map((title) => (
//                       <th
//                         key={title}
//                         className={`px-6 py-4 text-left text-xs font-semibold text-green-800 uppercase tracking-wider border-r border-green-200 last:border-r-0 ${
//                           title === 'Action' ? 'text-center' : ''
//                         }`}
//                       >
//                         {title}
//                       </th>
//                     ))}
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-gray-100">
//                   {users.map((user, idx) => {
//                     const isSelected = selectedUserId === user.id;
//                     return (
//                       <tr
//                         key={user.id}
//                         className={`cursor-pointer transition-all duration-200 ${
//                           isSelected 
//                             ? 'bg-green-50 border-l-4 border-l-green-500' 
//                             : 'bg-white hover:bg-gray-50'
//                         }`}
//                         onClick={() => setSelectedUserId(user.id)}
//                       >
//                         <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.empNo}</td>
//                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.username}</td>
//                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{user.email}</td>
//                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{user.phone}</td>
//                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{user.nic}</td>
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
//                             user.role === 'Admin' ? 'bg-red-100 text-red-800' :
//                             user.role === 'Manager' ? 'bg-blue-100 text-blue-800' :
//                             user.role === 'Supervisor' ? 'bg-yellow-100 text-yellow-800' :
//                             'bg-gray-100 text-gray-800'
//                           }`}>
//                             {user.role}
//                           </span>
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{user.designation}</td>
//                         <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate" title={user.address}>{user.address}</td>

//                         {/* Password column */}
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           <div className="flex items-center space-x-2">
//                             <span className="font-mono text-sm select-all">
//                               {visiblePasswords[user.id]
//                                 ? user.password
//                                 : '•'.repeat(user.password.length)}
//                             </span>
//                             <button
//                               onClick={(e) => { e.stopPropagation(); togglePasswordVisibility(user.id); }}
//                               className="p-1.5 rounded-lg hover:bg-green-100 transition-colors duration-200"
//                               title={visiblePasswords[user.id] ? 'Hide password' : 'Show password'}
//                             >
//                               {visiblePasswords[user.id] ? <EyeOff size={16} className="text-green-600" /> : <Eye size={16} className="text-green-600" />}
//                             </button>
//                             <button
//                               onClick={(e) => { e.stopPropagation(); copyToClipboard(user.password); }}
//                               className="p-1.5 rounded-lg hover:bg-green-100 transition-colors duration-200"
//                               title="Copy password"
//                             >
//                               <Clipboard size={16} className="text-green-600" />
//                             </button>
//                           </div>
//                         </td>

//                         {/* Action column */}
//                         <td className="px-6 py-4 whitespace-nowrap text-center">
//                           <div className="flex items-center justify-center space-x-2">
//                             <button
//                               className="flex items-center space-x-1 text-white bg-blue-600 hover:bg-blue-700 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 shadow-sm hover:shadow-md"
//                               onClick={(e) => { e.stopPropagation(); alert(`View user: ${user.username}`); }}
//                               title="View Details"
//                             >
//                               <ViewIcon size={14} />
//                               <span>View</span>
//                             </button>
//                             <button
//                               className="flex items-center space-x-1 text-white bg-yellow-500 hover:bg-yellow-600 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 shadow-sm hover:shadow-md"
//                               onClick={(e) => { e.stopPropagation(); alert(`Edit user: ${user.username}`); }}
//                               title="Edit User"
//                             >
//                               <Edit2 size={14} />
//                               <span>Edit</span>
//                             </button>
//                             <button
//                               className="flex items-center space-x-1 text-white bg-red-600 hover:bg-red-700 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 shadow-sm hover:shadow-md"
//                               onClick={(e) => { e.stopPropagation(); handleDeleteUser(user.id, user.username); }}
//                               title="Delete User"
//                             >
//                               <Trash2 size={14} />
//                               <span>Delete</span>
//                             </button>
//                           </div>
//                         </td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </main>

//         <div className="bg-white border-t border-gray-100 shadow-lg">
//           <Footer />
//         </div>
//       </div>
//     </div>
//   );
// }

// export default UserManageFirst;