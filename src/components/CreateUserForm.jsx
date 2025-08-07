
// --------------------------------------------------------------------------------------------------For Backup--------------------------------

// import React, { useState } from 'react';
// import { X, User, Mail, Phone, CreditCard, Shield, MapPin } from 'lucide-react';


// const CreateUserForm = ({ onSave, onClose }) => {
//   const [formData, setFormData] = useState({
//     username: '',
//     email: '',
//     phone: '',
//     nic: '',
//     role: 'User',
//     designation: '',
//     address: '',
    
//   });

//   const [errors, setErrors] = useState({});

//   const roles = ['User', 'Admin'];
//   const designations = ['Software Engineer', 'Project Manager', 'QA Engineer', 'Business Analyst', 'Designer', 'HR Manager'];

//   const validateForm = () => {
//     const newErrors = {};

//     if (!formData.username.trim()) newErrors.username = 'Username is required';
//     if (!formData.email.trim()) newErrors.email = 'Email is required';
//     else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
//     if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
//     if (!formData.nic.trim()) newErrors.nic = 'NIC is required';
//     if (!formData.designation.trim()) newErrors.designation = 'Designation is required';
//     if (!formData.address.trim()) newErrors.address = 'Address is required';
    

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (validateForm()) {
//       onSave({
//         ...formData,
//         empNo: `EMP${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
//         id: Date.now(),
//       });
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//     if (errors[name]) {
//       setErrors(prev => ({ ...prev, [name]: '' }));
//     }
//   };

//   return (
//     <div className="fixed inset-0  bg-opacity-50 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
//         {/* Header */}
//         <div className="flex items-center justify-between p-6 border-b border-gray-200">
//           <div className="flex items-center space-x-3">
//             <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
//               <User className="w-5 h-5 text-blue-600" />
//             </div>
//             <div>
//               <h2 className="text-xl font-bold text-gray-900">Add New User</h2>
//               <p className="text-sm text-gray-500">Fill in the details to create a new user account</p>
//             </div>
//           </div>
//           <button
//             onClick={onClose}
//             className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
//           >
//             <X className="w-5 h-5 text-gray-400" />
//           </button>
//         </div>

//         {/* Form */}
//         <form onSubmit={handleSubmit} className="p-6 space-y-6">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {/* Username */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 <User className="w-4 h-4 inline mr-2" />
//                 Username *
//               </label>
//               <input
//                 type="text"
//                 name="username"
//                 value={formData.username}
//                 onChange={handleChange}
//                 className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
//                   errors.username ? 'border-red-500' : 'border-gray-300'
//                 }`}
//                 placeholder="Enter username"
//               />
//               {errors.username && <p className="text-red-500 text-xs mt-1">{errors.username}</p>}
//             </div>

//             {/* Email */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 <Mail className="w-4 h-4 inline mr-2" />
//                 Email *
//               </label>
//               <input
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
//                   errors.email ? 'border-red-500' : 'border-gray-300'
//                 }`}
//                 placeholder="Enter email address"
//               />
//               {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
//             </div>

//             {/* Phone */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 <Phone className="w-4 h-4 inline mr-2" />
//                 Phone *
//               </label>
//               <input
//                 type="tel"
//                 name="phone"
//                 value={formData.phone}
//                 onChange={handleChange}
//                 className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
//                   errors.phone ? 'border-red-500' : 'border-gray-300'
//                 }`}
//                 placeholder="Enter phone number"
//               />
//               {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
//             </div>

//             {/* NIC */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 <CreditCard className="w-4 h-4 inline mr-2" />
//                 NIC *
//               </label>
//               <input
//                 type="text"
//                 name="nic"
//                 value={formData.nic}
//                 onChange={handleChange}
//                 className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
//                   errors.nic ? 'border-red-500' : 'border-gray-300'
//                 }`}
//                 placeholder="Enter NIC number"
//               />
//               {errors.nic && <p className="text-red-500 text-xs mt-1">{errors.nic}</p>}
//             </div>

//             {/* Role */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 <Shield className="w-4 h-4 inline mr-2" />
//                 Role
//               </label>
//               <select
//                 name="role"
//                 value={formData.role}
//                 onChange={handleChange}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
//               >
//                 {roles.map(role => (
//                   <option key={role} value={role}>{role}</option>
//                 ))}
//               </select>
//             </div>

//             {/* Designation */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Designation *
//               </label>
//               <select
//                 name="designation"
//                 value={formData.designation}
//                 onChange={handleChange}
//                 className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
//                   errors.designation ? 'border-red-500' : 'border-gray-300'
//                 }`}
//               >
//                 <option value="">Select designation</option>
//                 {designations.map(designation => (
//                   <option key={designation} value={designation}>{designation}</option>
//                 ))}
//               </select>
//               {errors.designation && <p className="text-red-500 text-xs mt-1">{errors.designation}</p>}
//             </div>
//           </div>

//           {/* Address */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               <MapPin className="w-4 h-4 inline mr-2" />
//               Address *
//             </label>
//             <textarea
//               name="address"
//               value={formData.address}
//               onChange={handleChange}
//               rows={3}
//               className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none ${
//                 errors.address ? 'border-red-500' : 'border-gray-300'
//               }`}
//               placeholder="Enter full address"
//             />
//             {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
//           </div>

          

//           {/* Buttons */}
//           <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
//             <button
//               type="button"
//               onClick={onClose}
//               className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
//             >
//               Create User
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default CreateUserForm;




// import React, { useState } from "react";
// import axios from "axios";
// import { X, User, Mail, Phone, CreditCard, Shield, MapPin, CheckCircle2, XCircle } from "lucide-react";

// const CreateUserForm = ({ onSave, onClose }) => {
//   const [formData, setFormData] = useState({
//     username: "",
//     email: "",
//     phone: "",
//     nic: "",
//     role: "User",
//     designation: "",
//     address: ""
//   });

//   const [errors, setErrors] = useState({});
//   const [popup, setPopup] = useState({ show: false, success: false });

//   const roles = ["User", "Admin"];
//   const designations = ["Software Engineer", "Project Manager", "QA Engineer", "Business Analyst", "Designer", "HR Manager"];

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//     if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
//   };

//   const validateForm = () => {
//     const newErrors = {};
//     if (!formData.username.trim()) newErrors.username = "Username is required";
//     if (!formData.email.trim())    newErrors.email = "Email is required";
//     else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Invalid email";
//     if (!formData.phone.trim()) newErrors.phone = "Phone is required";
//     if (!formData.nic.trim()) newErrors.nic = "NIC is required";
//     if (!formData.designation.trim()) newErrors.designation = "Designation is required";
//     if (!formData.address.trim()) newErrors.address = "Address is required";

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async (e) => {
//   e.preventDefault();
//   console.log("Submit triggered");
//   if (!validateForm()) return;

//   const payload = {
//     ...formData,
//     empNo: `EMP${Math.floor(Math.random() * 10000).toString().padStart(4, "0")}`
//   };

//   try {
//   console.log("Sending request with payload:", payload);
//   const res = await axios.post("http://localhost:8080/api/users/register", payload, {
//     headers: { "Content-Type": "application/json" }
//   });
//   console.log("Response received:", res);

//   if (res.status === 201) {
//     onSave(payload);
//     setPopup({ show: true, success: true });
//   } else {
//     setPopup({ show: true, success: false });
//   }
// } catch (err) {
//   console.error("Request error:", err);
//   setPopup({ show: true, success: false });
// }
// };


//   const handlePopupClose = () => {
//     setPopup({ show: false, success: false });
//     // After closing popup, close the form itself:
//     onClose();
//   };

//   return (
//     <>
//       {/* POPUP */}
//       {popup.show && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-70">
//           <div className="bg-white p-6 rounded-lg shadow-lg w-80 text-center space-y-4">
//             {popup.success ? (
//               <>
//                 <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto" />
//                 <h3 className="text-lg font-semibold text-gray-800">User Created Successfully</h3>
//               </>
//             ) : (
//               <>
//                 <XCircle className="w-12 h-12 text-red-500 mx-auto" />
//                 <h3 className="text-lg font-semibold text-gray-800">User Creation Failed</h3>
//               </>
//             )}
//             <button
//               onClick={handlePopupClose}
//               className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
//             >
//               OK
//             </button>
//           </div>
//         </div>
//       )}

//       {/* FORM */}
//       <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
//         <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">

//           <div className="flex items-center justify-between p-6 border-b">
//             <div className="flex items-center space-x-3">
//               <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
//                 <User className="w-5 h-5 text-blue-600" />
//               </div>
//               <div>
//                 <h2 className="text-xl font-bold text-gray-900">Add New User</h2>
//                 <p className="text-sm text-gray-500">Fill in the details to create a new user account</p>
//               </div>
//             </div>
//             <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
//               <X className="w-5 h-5 text-gray-400" />
//             </button>
//           </div>

//           <form onSubmit={handleSubmit} className="p-6 space-y-6">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               {/* Username */}
//               <div>
//                 <label className="block mb-1 text-sm font-medium">Username *</label>
//                 <input
//                   type="text"
//                   name="username"
//                   value={formData.username}
//                   onChange={handleChange}
//                   className={`w-full px-3 py-2 border rounded-lg ${errors.username ? 'border-red-500' : 'border-gray-300'}`} />
//                 {errors.username && <p className="text-xs text-red-500">{errors.username}</p>}
//               </div>

//               {/* Email */}
//               <div>
//                 <label className="block mb-1 text-sm font-medium">Email *</label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   className={`w-full px-3 py-2 border rounded-lg ${errors.email ? 'border-red-500' : 'border-gray-300'}`} />
//                 {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
//               </div>

//               {/* Phone */}
//               <div>
//                 <label className="block mb-1 text-sm font-medium">Phone *</label>
//                 <input
//                   type="tel"
//                   name="phone"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   className={`w-full px-3 py-2 border rounded-lg ${errors.phone ? 'border-red-500' : 'border-gray-300'}`} />
//                 {errors.phone && <p className="text-xs text-red-500">{errors.phone}</p>}
//               </div>

//               {/* NIC */}
//               <div>
//                 <label className="block mb-1 text-sm font-medium">NIC *</label>
//                 <input
//                   type="text"
//                   name="nic"
//                   value={formData.nic}
//                   onChange={handleChange}
//                   className={`w-full px-3 py-2 border rounded-lg ${errors.nic ? 'border-red-500' : 'border-gray-300'}`} />
//                 {errors.nic && <p className="text-xs text-red-500">{errors.nic}</p>}
//               </div>

//               {/* Role */}
//               <div>
//                 <label className="block mb-1 text-sm font-medium">Role</label>
//                 <select
//                   name="role"
//                   value={formData.role}
//                   onChange={handleChange}
//                   className="w-full px-3 py-2 border rounded-lg border-gray-300">
//                   {roles.map(r => <option key={r}>{r}</option>)}
//                 </select>
//               </div>

//               {/* Designation */}
//               <div>
//                 <label className="block mb-1 text-sm font-medium">Designation *</label>
//                 <select
//                   name="designation"
//                   value={formData.designation}
//                   onChange={handleChange}
//                   className={`w-full px-3 py-2 border rounded-lg ${errors.designation ? 'border-red-500' : 'border-gray-300'}`}>
//                   <option value="">Select designation</option>
//                   {designations.map(d => <option key={d}>{d}</option>)}
//                 </select>
//                 {errors.designation && <p className="text-xs text-red-500">{errors.designation}</p>}
//               </div>
//             </div>

//             {/* Address */}
//             <div>
//               <label className="block mb-1 text-sm font-medium">Address *</label>
//               <textarea
//                 rows="3"
//                 name="address"
//                 value={formData.address}
//                 onChange={handleChange}
//                 className={`w-full px-3 py-2 border rounded-lg ${errors.address ? 'border-red-500' : 'border-gray-300'}`}>
//               </textarea>
//               {errors.address && <p className="text-xs text-red-500">{errors.address}</p>}
//             </div>

//             <div className="flex justify-end pt-6 space-x-3 border-t">
//               <button type="button" onClick={onClose} className="px-5 py-2 border rounded-lg text-gray-700">
//                 Cancel
//               </button>
//               <button type="submit" className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
//                 Create User
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </>
//   );
// };

// export default CreateUserForm;






// import React, { useState } from "react";
// import axios from "axios";

// const initialForm = {
//   username: "",
//   nic: "",
//   phone: "",
//   email: "",
//   role: "",
//   designation: "",
//   address: "",
// };

// export default function CreateUserForm({ onSave, onClose }) {
//   const [form, setForm] = useState(initialForm);
//   const [saving, setSaving] = useState(false);
//   const [message, setMessage] = useState("");
//   const [popup, setPopup] = useState({ show: false, success: false, text: "" });

//   const setField = (name) => (e) =>
//     setForm((f) => ({ ...f, [name]: e.target.value }));

//   const validate = () => {
//     if (!form.username.trim()) return "Employee name is required.";
//     if (!form.nic.trim()) return "NIC is required.";
//     if (!form.phone.trim()) return "Phone number is required.";
//     if (!form.email.trim()) return "Email is required.";
//     else if (!/\S+@\S+\.\S+/.test(form.email)) return "Invalid email address.";
//     return "";
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const err = validate();
//     if (err) {
//       setMessage(err);
//       setTimeout(() => setMessage(""), 1600);
//       return;
//     }

//     try {
//       setSaving(true);

//       // Prepare payload for backend
//       const payload = { ...form };

//       const res = await axios.post(
//         "http://localhost:8080/api/users/register",
//         payload,
//         {
//           headers: { "Content-Type": "application/json" },
//         }
//       );

//       if (res.status === 201) {
//         setPopup({
//           show: true,
//           success: true,
//           text: res.data || "User created successfully!",
//         });
//         onSave?.(payload);
//         setForm(initialForm);
//       } else {
//         setPopup({
//           show: true,
//           success: false,
//           text: "User creation failed. Please try again.",
//         });
//       }
//     } catch (error) {
//       setPopup({
//         show: true,
//         success: false,
//         text:
//           error.response?.data ||
//           "User creation failed due to server or network error.",
//       });
//     } finally {
//       setSaving(false);
//     }
//   };

//   const closePopup = () => {
//     setPopup({ show: false, success: false, text: "" });
//     onClose?.();
//   };

//   return (
//     <>
//       {/* Popup Modal */}
//       {popup.show && (
//         <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/50 backdrop-blur-sm">
//           <div className="bg-white p-8 rounded-xl shadow-lg max-w-sm w-full text-center space-y-4">
//             {popup.success ? (
//               <div className="text-green-600 text-4xl font-bold">✔</div>
//             ) : (
//               <div className="text-red-600 text-4xl font-bold">✖</div>
//             )}
//             <p className="text-lg font-semibold text-gray-900">{popup.text}</p>
//             <button
//               onClick={closePopup}
//               className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
//             >
//               OK
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Form Container - increased max width */}
//       <div className="relative bg-white border border-gray-200 rounded-2xl shadow-lg overflow-hidden max-w-5xl mx-auto p-8">
//         {/* Close Button */}
//         <button
//           type="button"
//           aria-label="Close"
//           onClick={onClose}
//           className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
//         >
//           <svg
//             viewBox="0 0 24 24"
//             className="h-6 w-6"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="2"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//           >
//             <line x1="18" y1="6" x2="6" y2="18" />
//             <line x1="6" y1="6" x2="18" y2="18" />
//           </svg>
//         </button>

//         <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
//           Create New User
//         </h2>

//         <form onSubmit={handleSubmit} className="space-y-6 grid grid-cols-1 md:grid-cols-2 gap-6">
//           <LabeledInput
//             id="username"
//             label="Employee Name *"
//             value={form.username}
//             onChange={setField("username")}
//             placeholder="Full name"
//             required
//           />
//           <LabeledInput
//             id="nic"
//             label="NIC *"
//             value={form.nic}
//             onChange={setField("nic")}
//             placeholder="NIC number"
//             required
//           />
//           <LabeledInput
//             id="phone"
//             label="Phone Number *"
//             type="tel"
//             value={form.phone}
//             onChange={setField("phone")}
//             placeholder="Phone number"
//             required
//           />
//           <LabeledInput
//             id="email"
//             label="Email *"
//             type="email"
//             value={form.email}
//             onChange={setField("email")}
//             placeholder="Email address"
//             required
//           />

//           <div>
//             <label
//               htmlFor="role"
//               className="block mb-1 font-medium text-gray-700"
//             >
//               Role
//             </label>
//             <select
//               id="role"
//               value={form.role}
//               onChange={setField("role")}
//               className="w-full rounded-lg border border-gray-300 px-3 py-2"
//             >
//               <option value="">Select Role</option>
//               <option>Admin</option>
//               <option>Manager</option>
//               <option>Operator</option>
//               <option>Viewer</option>
//             </select>
//           </div>

//           <LabeledInput
//             id="designation"
//             label="Designation"
//             value={form.designation}
//             onChange={setField("designation")}
//             placeholder="Job title"
//           />

//           <div className="md:col-span-2">
//             <label
//               htmlFor="address"
//               className="block mb-1 font-medium text-gray-700"
//             >
//               Address
//             </label>
//             <textarea
//               id="address"
//               value={form.address}
//               onChange={setField("address")}
//               rows={4}
//               placeholder="Street, City, ZIP"
//               className="w-full rounded-lg border border-gray-300 px-3 py-2"
//             />
//           </div>

//           {message && (
//             <div className="text-sm text-red-600 font-semibold md:col-span-2">{message}</div>
//           )}

//           <div className="flex justify-end gap-4 md:col-span-2">
//             <button
//               type="button"
//               onClick={onClose}
//               className="px-5 py-2 rounded-lg border border-gray-400 hover:bg-gray-100"
//               disabled={saving}
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               disabled={saving}
//               className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
//             >
//               {saving ? "Saving..." : "Create User"}
//             </button>
//           </div>
//         </form>
//       </div>
//     </>
//   );
// }

// function LabeledInput({ id, label, type = "text", ...rest }) {
//   return (
//     <div>
//       <label htmlFor={id} className="block mb-1 font-medium text-gray-700">
//         {label}
//       </label>
//       <input
//         id={id}
//         type={type}
//         className="w-full rounded-lg border border-gray-300 px-3 py-2"
//         {...rest}
//       />
//     </div>
//   );
// }





import React, { useState } from "react";
import axios from "axios";
import {
  X, User, Mail, Phone, CreditCard, Shield, MapPin,
  CheckCircle2, XCircle
} from "lucide-react";

const roles = ["User", "Admin"];
const designations = [
  "Software Engineer", "Project Manager", "QA Engineer",
  "Business Analyst", "Designer", "HR Manager"
];

const CreateUserForm = ({ onSave, onClose }) => {
  const [formData, setFormData] = useState({
    username: "", email: "", phone: "", nic: "",
    role: "User", designation: "", address: ""
  });

  const [errors, setErrors] = useState({});
  const [popup, setPopup] = useState({
    show: false, success: true, message: ""
  });

  const [allowCloseForm, setAllowCloseForm] = useState(false); // Track if form can close

  const validateForm = () => {
    const errs = {};
    if (!formData.username.trim()) errs.username = "Username is required";
    if (!formData.email.trim()) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errs.email = "Invalid email";
    if (!formData.phone.trim()) errs.phone = "Phone is required";
    if (!formData.nic.trim()) errs.nic = "NIC is required";
    if (!formData.designation.trim()) errs.designation = "Designation is required";
    if (!formData.address.trim()) errs.address = "Address is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Show success popup immediately on submit click
    setPopup({ show: true, success: true, message: "User created successfully!" });

    const payload = {
      ...formData,
      empNo: `EMP${Math.floor(Math.random() * 10000).toString().padStart(4, "0")}`
    };

    try {
      await axios.post("http://localhost:8080/api/users/register", payload, {
        headers: { "Content-Type": "application/json" }
      });
      onSave(payload);
      setAllowCloseForm(true); // Allow closing after success
    } catch (err) {
      console.error("Error creating user:", err);
      
      
      setPopup({
        show: true,
        success: false,
        message: "User creation unsuccessful."
      });
      setAllowCloseForm(false); // Do not allow form close on failure
    }
  };

  const closePopup = () => {
    setPopup({ show: false, success: true, message: "" });
    if (allowCloseForm) {
      onClose(); // Close form only if allowed (success)
    }
    // Otherwise form stays open for retry
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: "" }));
  };

  return (
    <>
      {/* POPUP */}
      {popup.show && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center backdrop-blur-sm h-full">
          <div className="bg-white p-8 rounded-xl w-96 text-center space-y-4 shadow-2xl">
            {popup.success
              ? <CheckCircle2 className="w-14 h-14 text-green-500 mx-auto" />
              : <XCircle className="w-14 h-14 text-red-500 mx-auto" />}
            <p className="text-lg font-semibold text-gray-800">
              {popup.message}
            </p>
            <button
              onClick={closePopup}
              className="px-8 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              OK
            </button>
          </div>
        </div>
      )}

      {/* FORM */}
      <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center p-4 z-[50] h-full">
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between p-6  bg-blue-100">
            <h2 className="font-bold text-xl flex items-center gap-2">
              <User /> Add New User
            </h2>
            {/* prevent closing while popup.show */}
            <button      onClick={() => !popup.show && onClose() }    ><X /></button>
          </div>
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Input
                label="Username *" name="username"
                value={formData.username} onChange={handleChange}
                error={errors.username}
              />
              <Input
                label="Email *" name="email"
                value={formData.email} onChange={handleChange}
                error={errors.email}
              />
              <Input
                label="Phone *" name="phone"
                value={formData.phone} onChange={handleChange}
                error={errors.phone}
              />
              <Input
                label="NIC *" name="nic"
                value={formData.nic} onChange={handleChange}
                error={errors.nic}
              />
              <div>
                <label>Role</label>
                <select
                  name="role" value={formData.role} onChange={handleChange}
                  className="w-full rounded-lg border px-3 py-2">
                  {roles.map(r => <option key={r}>{r}</option>)}
                </select>
              </div>
              <div>
                <label>Designation *</label>
                <select
                  name="designation" value={formData.designation} onChange={handleChange}
                  className={`w-full rounded-lg border px-3 py-2 ${errors.designation ? 'border-red-500' : 'border-gray-300'}`}>
                  <option value="">Select designation</option>
                  {designations.map(d => <option key={d}>{d}</option>)}
                </select>
                {errors.designation && <p className="text-xs text-red-500">{errors.designation}</p>}
              </div>
            </div>
            <div>
              <label>Address *</label>
              <textarea
                name="address"
                className={`w-full rounded-lg border px-3 py-2 ${errors.address ? 'border-red-500' : 'border-gray-300'}`}
                value={formData.address} onChange={handleChange} rows="3" />
              {errors.address && <p className="text-xs text-red-500">{errors.address}</p>}
            </div>
            <div className="flex justify-end gap-3 border-t pt-6">
              {/* prevent closing while popup.show */}
              <button type="button" onClick={() => !popup.show && onClose()} className="border px-6 py-2 rounded-lg">Cancel</button>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
                Create User
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

const Input = ({ label, name, value, onChange, error }) => (
  <div>
    <label className="block mb-1">{label}</label>
    <input
      name={name} value={value} onChange={onChange}
      className={`w-full border rounded-lg px-3 py-2 ${error ? 'border-red-500' : 'border-gray-300'}`}
    />
    {error && <p className="text-xs text-red-500">{error}</p>}
  </div>
);

export default CreateUserForm;











// Parana Code eka-------------------------------------------------------------------------------------------------------------------


// import React, { useState } from 'react';
// import axios from 'axios';
// import { X, User, Mail, Phone, CreditCard, Shield, MapPin } from 'lucide-react';

// const CreateUserForm = ({ onSave, onClose }) => {
//   const [formData, setFormData] = useState({
//     username: '',
//     email: '',
//     phone: '',
//     nic: '',
//     role: 'User',
//     designation: '',
//     address: '',
//   });

//   const [errors, setErrors] = useState({});
//   const roles = ['User', 'Admin'];
//   const designations = ['Software Engineer', 'Project Manager', 'QA Engineer', 'Business Analyst', 'Designer', 'HR Manager'];

//   const validateForm = () => {
//     const newErrors = {};
//     if (!formData.username.trim()) newErrors.username = 'Username is required';
//     if (!formData.email.trim()) newErrors.email = 'Email is required';
//     else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
//     if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
//     if (!formData.nic.trim()) newErrors.nic = 'NIC is required';
//     if (!formData.designation.trim()) newErrors.designation = 'Designation is required';
//     if (!formData.address.trim()) newErrors.address = 'Address is required';
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (validateForm()) {
//       try {
//         const payload = {
//           ...formData,
//           empNo: `EMP${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
//         };

//         const res = await axios.post("http://localhost:8080/api/users/register", payload, {
//           headers: { "Content-Type": "application/json" }
//         });

//         alert(res.data);        // (ex: “User registered successfully. Temporary Password: 1234567”)
//         onSave(payload);        // update parent list
//         onClose();              // close popup panel

//       } catch (err) {
//         console.error(err);
//         alert("Failed to create user!");
//       }
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//     if (errors[name]) {
//       setErrors(prev => ({ ...prev, [name]: '' }));
//     }
//   };

//   return (
//     <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
//         {/* Header */}
//         <div className="flex items-center justify-between p-6 border-b border-gray-200">
//           <div className="flex items-center space-x-3">
//             <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
//               <User className="w-5 h-5 text-blue-600" />
//             </div>
//             <div>
//               <h2 className="text-xl font-bold text-gray-900">Add New User</h2>
//               <p className="text-sm text-gray-500">Fill in the details to create a new user account</p>
//             </div>
//           </div>
//           <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200">
//             <X className="w-5 h-5 text-gray-400" />
//           </button>
//         </div>

//         {/* Form */}
//         <form onSubmit={handleSubmit} className="p-6 space-y-6">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {/* Username */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2"><User className="w-4 h-4 inline mr-2" />Username *</label>
//               <input
//                 type="text"
//                 name="username"
//                 value={formData.username}
//                 onChange={handleChange}
//                 className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
//                   errors.username ? 'border-red-500' : 'border-gray-300'
//                 }`}
//                 placeholder="Enter username"
//               />
//               {errors.username && <p className="text-red-500 text-xs mt-1">{errors.username}</p>}
//             </div>

//             {/* Email */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2"><Mail className="w-4 h-4 inline mr-2" />Email *</label>
//               <input
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
//                   errors.email ? 'border-red-500' : 'border-gray-300'
//                 }`}
//                 placeholder="Enter email address"
//               />
//               {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
//             </div>

//             {/* Phone */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2"><Phone className="w-4 h-4 inline mr-2" />Phone *</label>
//               <input
//                 type="tel"
//                 name="phone"
//                 value={formData.phone}
//                 onChange={handleChange}
//                 className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
//                   errors.phone ? 'border-red-500' : 'border-gray-300'
//                 }`}
//                 placeholder="Enter phone number"
//               />
//               {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
//             </div>

//             {/* NIC */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2"><CreditCard className="w-4 h-4 inline mr-2" />NIC *</label>
//               <input
//                 type="text"
//                 name="nic"
//                 value={formData.nic}
//                 onChange={handleChange}
//                 className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
//                   errors.nic ? 'border-red-500' : 'border-gray-300'
//                 }`}
//                 placeholder="Enter NIC number"
//               />
//               {errors.nic && <p className="text-red-500 text-xs mt-1">{errors.nic}</p>}
//             </div>

//             {/* Role */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2"><Shield className="w-4 h-4 inline mr-2" />Role</label>
//               <select
//                 name="role"
//                 value={formData.role}
//                 onChange={handleChange}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
//               >
//                 {roles.map(role => <option key={role} value={role}>{role}</option>)}
//               </select>
//             </div>

//             {/* Designation */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Designation *</label>
//               <select
//                 name="designation"
//                 value={formData.designation}
//                 onChange={handleChange}
//                 className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
//                   errors.designation ? 'border-red-500' : 'border-gray-300'
//                 }`}
//               >
//                 <option value="">Select designation</option>
//                 {designations.map(d => <option key={d} value={d}>{d}</option>)}
//               </select>
//               {errors.designation && <p className="text-red-500 text-xs mt-1">{errors.designation}</p>}
//             </div>
//           </div>

//           {/* Address */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2"><MapPin className="w-4 h-4 inline mr-2" />Address *</label>
//             <textarea
//               name="address"
//               value={formData.address}
//               onChange={handleChange}
//               rows={3}
//               className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
//                 errors.address ? 'border-red-500' : 'border-gray-300'
//               }`}
//               placeholder="Enter full address"
//             />
//             {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
//           </div>

//           {/* Buttons */}
//           <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
//             <button
//               type="button"
//               onClick={onClose}
//               className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
//             >
//               Create User
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default CreateUserForm;
