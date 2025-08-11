// import React, { useState } from "react";
// import axios from "axios";
// import {
//   X, User, CheckCircle2, XCircle
// } from "lucide-react";

// const roles = ["User", "Admin"];
// const designations = [
//   "Software Engineer", "Project Manager", "QA Engineer",
//   "Business Analyst", "Designer", "HR Manager"
// ];

// const EditUser = ({ userId, initialData, onSave, onClose }) => {
//   const [formData, setFormData] = useState({
//     username: initialData?.username || "",
//     email: initialData?.email || "",
//     phone: initialData?.phone || "",
//     nic: initialData?.nic || "",
//     role: initialData?.role || "User",
//     designation: initialData?.designation || "",
//     address: initialData?.address || "",
//     password: "",
//     confirmPassword: ""
//   });

//   const [errors, setErrors] = useState({});
//   const [popup, setPopup] = useState({ show: false, success: true, message: "" });
//   const [allowCloseForm, setAllowCloseForm] = useState(false);

//   const validateForm = () => {
//     const errs = {};
//     if (!formData.username.trim()) errs.username = "Username is required";
//     if (!formData.email.trim()) errs.email = "Email is required";
//     else if (!/\S+@\S+\.\S+/.test(formData.email)) errs.email = "Invalid email";
//     if (!formData.phone.trim()) errs.phone = "Phone is required";
//     if (!formData.nic.trim()) errs.nic = "NIC is required";
//     if (!formData.designation.trim()) errs.designation = "Designation is required";
//     if (!formData.address.trim()) errs.address = "Address is required";

//     // Password validation only if user tries to change password
//     if (formData.password || formData.confirmPassword) {
//       if (formData.password.length < 6) {
//         errs.password = "Password must be at least 6 characters";
//       }
//       if (formData.password !== formData.confirmPassword) {
//         errs.confirmPassword = "Passwords do not match";
//       }
//     }

//     setErrors(errs);
//     return Object.keys(errs).length === 0;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validateForm()) return;

//     // Prepare payload; only include password if user wants to change it
//     const payload = { ...formData };
//     if (!formData.password) {
//       delete payload.password;
//       delete payload.confirmPassword;
//     } else {
//       delete payload.confirmPassword; // not needed in backend
//     }

//     try {
//       const res = await axios.put(
//         `http://localhost:8080/api/users/${userId}`, // use actual userId prop
//         payload,
//         { headers: { "Content-Type": "application/json" } }
//       );

//       setPopup({ show: true, success: true, message: "User updated successfully!" });
//       onSave(res.data);
//       setAllowCloseForm(true);
//     } catch (err) {
//       console.error("Error updating user:", err);
//       setPopup({ show: true, success: false, message: "User update failed." });
//       setAllowCloseForm(false);
//     }
//   };

//   const closePopup = () => {
//     setPopup({ show: false, success: true, message: "" });
//     if (allowCloseForm) onClose();
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(f => ({ ...f, [name]: value }));
//     if (errors[name]) setErrors(prev => ({ ...prev, [name]: "" }));
//   };

//   return (
//     <>
//       {popup.show && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center backdrop-blur-sm h-full">
//           <div className="bg-white p-8 rounded-xl w-96 text-center space-y-4 shadow-2xl">
//             {popup.success
//               ? <CheckCircle2 className="w-14 h-14 text-green-500 mx-auto" />
//               : <XCircle className="w-14 h-14 text-red-500 mx-auto" />}
//             <p className="text-lg font-semibold text-gray-800">{popup.message}</p>
//             <button
//               onClick={closePopup}
//               className="px-8 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
//             >
//               OK
//             </button>
//           </div>
//         </div>
//       )}

//       <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center p-4 z-[50] h-full">
//         <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
//           <div className="flex justify-between p-6 bg-blue-100">
//             <h2 className="font-bold text-xl flex items-center gap-2">
//               <User /> Edit User
//             </h2>
//             <button onClick={() => !popup.show && onClose()}><X /></button>
//           </div>
//           <form onSubmit={handleSubmit} className="p-6 space-y-6">
//             <div className="grid md:grid-cols-2 gap-6">
//               <Input label="Username *" name="username" value={formData.username} onChange={handleChange} error={errors.username} />
//               <Input label="Email *" name="email" value={formData.email} onChange={handleChange} error={errors.email} />
//               <Input label="Phone *" name="phone" value={formData.phone} onChange={handleChange} error={errors.phone} />
//               <Input label="NIC *" name="nic" value={formData.nic} onChange={handleChange} error={errors.nic} />
//               <div>
//                 <label>Role</label>
//                 <select name="role" value={formData.role} onChange={handleChange} className="w-full rounded-lg border px-3 py-2">
//                   {roles.map(r => <option key={r}>{r}</option>)}
//                 </select>
//               </div>
//               <div>
//                 <label>Designation *</label>
//                 <select
//                   name="designation"
//                   value={formData.designation}
//                   onChange={handleChange}
//                   className={`w-full rounded-lg border px-3 py-2 ${errors.designation ? 'border-red-500' : 'border-gray-300'}`}
//                 >
//                   <option value="">Select designation</option>
//                   {designations.map(d => <option key={d}>{d}</option>)}
//                 </select>
//                 {errors.designation && <p className="text-xs text-red-500">{errors.designation}</p>}
//               </div>

//               {/* Password fields */}
//               <Input
//                 label="New Password"
//                 name="password"
//                 type="password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 error={errors.password}
//               />
//               <Input
//                 label="Confirm Password"
//                 name="confirmPassword"
//                 type="password"
//                 value={formData.confirmPassword}
//                 onChange={handleChange}
//                 error={errors.confirmPassword}
//               />
//             </div>

//             <div>
//               <label>Address *</label>
//               <textarea
//                 name="address"
//                 className={`w-full rounded-lg border px-3 py-2 ${errors.address ? 'border-red-500' : 'border-gray-300'}`}
//                 value={formData.address}
//                 onChange={handleChange}
//                 rows="3"
//               />
//               {errors.address && <p className="text-xs text-red-500">{errors.address}</p>}
//             </div>

//             <div className="flex justify-end gap-3 border-t pt-6">
//               <button type="button" onClick={() => !popup.show && onClose()} className="border px-6 py-2 rounded-lg">Cancel</button>
//               <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">Update User</button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </>
//   );
// };

// const Input = ({ label, name, value, onChange, error, type = "text" }) => (
//   <div>
//     <label className="block mb-1">{label}</label>
//     <input
//       name={name}
//       type={type}
//       value={value}
//       onChange={onChange}
//       className={`w-full border rounded-lg px-3 py-2 ${error ? 'border-red-500' : 'border-gray-300'}`}
//     />
//     {error && <p className="text-xs text-red-500">{error}</p>}
//   </div>
// );

// export default EditUser;


// import React, { useState } from "react";
// import axios from "axios";
// import {
//   X, User, CheckCircle2, XCircle
// } from "lucide-react";

// const roles = ["User", "Admin"];
// const designations = [
//   "Software Engineer", "Project Manager", "QA Engineer",
//   "Business Analyst", "Designer", "HR Manager"
// ];

// const EditUser = ({ Id, initialData, onSave, onClose }) => {
//   const [formData, setFormData] = useState({
//     username: initialData?.username || "",
//     email: initialData?.email || "",
//     phone: initialData?.phone || "",
//     nic: initialData?.nic || "",
//     role: initialData?.role || "User",
//     designation: initialData?.designation || "",
//     address: initialData?.address || "",
//     password: ""
//   });

//   const [errors, setErrors] = useState({});
//   const [popup, setPopup] = useState({ show: false, success: true, message: "" });
//   const [allowCloseForm, setAllowCloseForm] = useState(false);

//   const validateForm = () => {
//     const errs = {};
//     if (!formData.username.trim()) errs.username = "Username is required";
//     if (!formData.email.trim()) errs.email = "Email is required";
//     else if (!/\S+@\S+\.\S+/.test(formData.email)) errs.email = "Invalid email";
//     if (!formData.phone.trim()) errs.phone = "Phone is required";
//     if (!formData.nic.trim()) errs.nic = "NIC is required";
//     if (!formData.designation.trim()) errs.designation = "Designation is required";
//     if (!formData.address.trim()) errs.address = "Address is required";

//     // Password validation only if user tries to change password
//     if (formData.password && formData.password.length < 6) {
//       errs.password = "Password must be at least 6 characters";
//     }

//     setErrors(errs);
//     return Object.keys(errs).length === 0;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validateForm()) return;

//     // Prepare payload; only include password if user wants to change it
//     const payload = { ...formData };
//     if (!formData.password) {
//       delete payload.password;
//     }

//    try {
//   const res = await axios.put(`http://localhost:8080/api/users/update/${Id}`, // Use the prop correctly
//     payload, // This should be the cleaned formData
//     { headers: { "Content-Type": "application/json" } }
//   );

//     setPopup({ show: true, success: true, message: "User updated successfully!" });
//     onSave(res.data);
//     setAllowCloseForm(true);
//     } catch (err) {
//     console.error("Error updating user:", err);
//     setPopup({ show: true, success: false, message: "User update failed." });
//     setAllowCloseForm(false);
//    }
//   };

//   const closePopup = () => {
//     setPopup({ show: false, success: true, message: "" });
//     if (allowCloseForm) onClose();
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(f => ({ ...f, [name]: value }));
//     if (errors[name]) setErrors(prev => ({ ...prev, [name]: "" }));
//   };

//   return (
//     <>
//       {popup.show && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center backdrop-blur-sm h-full">
//           <div className="bg-white p-8 rounded-xl w-96 text-center space-y-4 shadow-2xl">
//             {popup.success
//               ? <CheckCircle2 className="w-14 h-14 text-green-500 mx-auto" />
//               : <XCircle className="w-14 h-14 text-red-500 mx-auto" />}
//             <p className="text-lg font-semibold text-gray-800">{popup.message}</p>
//             <button
//               onClick={closePopup}
//               className="px-8 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
//             >
//               OK
//             </button>
//           </div>
//         </div>
//       )}

//       <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center p-4 z-[50] h-full">
//         <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
//           <div className="flex justify-between p-6 bg-blue-100">
//             <h2 className="font-bold text-xl flex items-center gap-2">
//               <User /> Edit User
//             </h2>
//             <button onClick={() => !popup.show && onClose()}><X /></button>
//           </div>
//           <form onSubmit={handleSubmit} className="p-6 space-y-6">
//             <div className="grid md:grid-cols-2 gap-6">
//               <Input label="Username *" name="username" value={formData.username} onChange={handleChange} error={errors.username} />
//               <Input label="Email *" name="email" value={formData.email} onChange={handleChange} error={errors.email} />
//               <Input label="Phone *" name="phone" value={formData.phone} onChange={handleChange} error={errors.phone} />
//               <Input label="NIC *" name="nic" value={formData.nic} onChange={handleChange} error={errors.nic} />
//               <div>
//                 <label>Role</label>
//                 <select name="role" value={formData.role} onChange={handleChange} className="w-full rounded-lg border px-3 py-2">
//                   {roles.map(r => <option key={r}>{r}</option>)}
//                 </select>
//               </div>
//               <div>
//                 <label>Designation *</label>
//                 <select
//                   name="designation"
//                   value={formData.designation}
//                   onChange={handleChange}
//                   className={`w-full rounded-lg border px-3 py-2 ${errors.designation ? 'border-red-500' : 'border-gray-300'}`}
//                 >
//                   <option value="">Select designation</option>
//                   {designations.map(d => <option key={d}>{d}</option>)}
//                 </select>
//                 {errors.designation && <p className="text-xs text-red-500">{errors.designation}</p>}
//               </div>

//               {/* Password field */}
//               <Input
//                 label="New Password"
//                 name="password"
//                 type="password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 error={errors.password}
//               />
//             </div>

//             <div>
//               <label>Address *</label>
//               <textarea
//                 name="address"
//                 className={`w-full rounded-lg border px-3 py-2 ${errors.address ? 'border-red-500' : 'border-gray-300'}`}
//                 value={formData.address}
//                 onChange={handleChange}
//                 rows="3"
//               />
//               {errors.address && <p className="text-xs text-red-500">{errors.address}</p>}
//             </div>

//             <div className="flex justify-end gap-3 border-t pt-6">
//               <button type="button" onClick={() => !popup.show && onClose()} className="border px-6 py-2 rounded-lg">Cancel</button>
//               <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">Update User</button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </>
//   );
// };

// const Input = ({ label, name, value, onChange, error, type = "text" }) => (
//   <div>
//     <label className="block mb-1">{label}</label>
//     <input
//       name={name}
//       type={type}
//       value={value}
//       onChange={onChange}
//       className={`w-full border rounded-lg px-3 py-2 ${error ? 'border-red-500' : 'border-gray-300'}`}
//     />
//     {error && <p className="text-xs text-red-500">{error}</p>}
//   </div>
// );

// export default EditUser;



// import React, { useState, useEffect } from "react";
// import axios from "axios";

// function UpdateUserForm({ userId, onUpdateSuccess }) {
//   const [formData, setFormData] = useState({
//     username: "",
//     password: "",
//     email: "",
//     role: ""
//   });
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");

//   // Fetch existing user details
//   useEffect(() => {
//     if (userId) {
//       axios
//         .get(`http://localhost:8080/api/users/update/${userId}`)
//         .then((res) => {
//           setFormData({
//             username: res.data.username || "",
//             password: "", // Keep empty to avoid showing the old password
//             email: res.data.email || "",
//             role: res.data.role || ""
//           });
//         })
//         .catch((err) => {
//           console.error(err);
//           setMessage("Error fetching user details");
//         });
//     }
//   }, [userId]);

//   // Handle input changes
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   // Handle form submission
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setLoading(true);

//     axios
//       .put(`http://localhost:8080/api/users/update/${userId}`, formData)
//       .then((res) => {
//         setMessage("User updated successfully!");
//         setLoading(false);
//         if (onUpdateSuccess) onUpdateSuccess();
//       })
//       .catch((err) => {
//         console.error(err);
//         setMessage("Error updating user");
//         setLoading(false);
//       });
//   };

//   return (
//     <div className="p-4 max-w-md mx-auto border rounded-lg shadow">
//       <h2 className="text-xl font-bold mb-4">Update User</h2>
//       {message && <p className="mb-3 text-blue-600">{message}</p>}

//       <form onSubmit={handleSubmit}>
//         <label className="block mb-2 font-medium">Username</label>
//         <input
//           type="text"
//           name="username"
//           value={formData.username}
//           onChange={handleChange}
//           className="w-full p-2 border rounded mb-4"
//           required
//         />

//         <label className="block mb-2 font-medium">Password</label>
//         <input
//           type="password"
//           name="password"
//           placeholder="Leave blank if unchanged"
//           value={formData.password}
//           onChange={handleChange}
//           className="w-full p-2 border rounded mb-4"
//         />

//         <label className="block mb-2 font-medium">Email</label>
//         <input
//           type="email"
//           name="email"
//           value={formData.email}
//           onChange={handleChange}
//           className="w-full p-2 border rounded mb-4"
//           required
//         />

//         <label className="block mb-2 font-medium">Role</label>
//         <select
//           name="role"
//           value={formData.role}
//           onChange={handleChange}
//           className="w-full p-2 border rounded mb-4"
//           required
//         >
//           <option value="">Select role</option>
//           <option value="ADMIN">Admin</option>
//           <option value="USER">User</option>
//         </select>

//         <button
//           type="submit"
//           disabled={loading}
//           className="w-full bg-blue-500 hover:bg-blue-600 text-white p-2 rounded"
//         >
//           {loading ? "Updating..." : "Update User"}
//         </button>
//       </form>
//     </div>
//   );
// }

// export default UpdateUserForm;

import React, { useState, useEffect } from "react";
import axios from "axios";

function UpdateUserForm({ userId, onClose }) {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    role: "User",
    password: "",
    nic: "",
    phone: "",
    address: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  useEffect(() => {
    axios.get(`http://localhost:8080/api/users/${userId}`)
      .then((res) => setFormData(prev => ({ ...prev, ...res.data, password: "" })))
      .catch(() => setApiError("Failed to fetch user data."));
  }, [userId]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors(prev => ({ ...prev, [e.target.name]: "" }));
    setApiError("");
  };

  const validate = () => {
    const errs = {};
    if (!formData.username.trim()) errs.username = "Username is required";
    if (!formData.email.trim()) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errs.email = "Email is invalid";
    if (!formData.nic.trim()) errs.nic = "NIC is required";
    if (!formData.phone.trim()) errs.phone = "Phone number is required";
    if (!formData.address.trim()) errs.address = "Address is required";
    return errs;
  };

  const generatePassword = () => {
    const newPass = Math.floor(100000 + Math.random() * 900000).toString();
    setFormData({ ...formData, password: newPass });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    setApiError("");
    try {
      await axios.put(`http://localhost:8080/api/users/${userId}`, formData);
      alert("User updated successfully!");
      onClose();
      window.location.reload();
    } catch {
      setApiError("Failed to update user. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center p-4 z-[50] h-full">
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between p-6 bg-blue-100">
            <h2 className="font-bold text-xl">Update User</h2>
            <button
              onClick={() => !loading && onClose()}
              className="text-xl font-bold"
              aria-label="Close form"
              disabled={loading}
            >
              ×
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {apiError && <p className="text-red-600 text-center mb-4">{apiError}</p>}

            <div className="grid md:grid-cols-2 gap-6">
              <Input
                label="Username *"
                name="username"
                value={formData.username}
                onChange={handleChange}
                error={errors.username}
              />
              <Input
                label="Email *"
                name="email"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
                type="email"
              />
              <Input
                label="NIC *"
                name="nic"
                value={formData.nic}
                onChange={handleChange}
                error={errors.nic}
              />
              <Input
                label="Phone Number *"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                error={errors.phone}
              />
              <div>
                <label className="block mb-1 font-semibold">Role</label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="w-full rounded-lg border px-3 py-2"
                >
                  <option>User</option>
                  <option>Admin</option>
                </select>
              </div>

              <div className="flex flex-col">
                <label className="block mb-1 font-semibold">Password</label>
                <div className="flex gap-2">
                    <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Leave blank to keep current password"
                    className="flex-1 rounded-lg border px-3 py-2"
                    />
                    <button
                    type="button"
                    onClick={generatePassword}
                    className="bg-green-600 hover:bg-green-700 text-white rounded-lg px-4"
                    >
                    Generate
                    </button>
                </div>
                <p className="mt-1 text-sm text-red-600 italic">
                    To change the password, click the &quot;Generate&quot; button. Otherwise, leave this field blank to keep the current password.
                </p>
                </div>
            </div>

            <div>
              <label className="block mb-1 font-semibold">Address *</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                rows={3}
                className={`w-full rounded-lg border px-3 py-2 resize-none ${
                  errors.address ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.address && (
                <p className="text-xs text-red-500 mt-1">{errors.address}</p>
              )}
            </div>

            <div className="flex justify-end gap-3 border-t pt-6">
              <button
                type="button"
                onClick={() => !loading && onClose()}
                className="border px-6 py-2 rounded-lg"
                disabled={loading}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className={`bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 ${
                  loading ? "cursor-not-allowed opacity-60" : ""
                }`}
              >
                {loading ? "Updating..." : "Update User"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

const Input = ({ label, name, value, onChange, error, type = "text" }) => (
  <div>
    <label className="block mb-1 font-semibold">{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      className={`w-full rounded-lg border px-3 py-2 ${
        error ? "border-red-500" : "border-gray-300"
      }`}
    />
    {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
  </div>
);

export default UpdateUserForm;




// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import {
//   X, User, CheckCircle2, XCircle
// } from "lucide-react";

// const roles = ["User", "Admin"];
// const designations = [
//   "Software Engineer", "Project Manager", "QA Engineer",
//   "Business Analyst", "Designer", "HR Manager"
// ];

// const EditUserForm = ({ userId, initialData, onSave, onClose }) => {
//   // Initialize with passed user data or empty defaults
//   const [formData, setFormData] = useState({
//     username: "",
//     email: "",
//     phone: "",
//     nic: "",
//     role: "User",
//     designation: "",
//     address: "",
//     password: ""  // optional password field
//   });

//   const [errors, setErrors] = useState({});
//   const [popup, setPopup] = useState({ show: false, success: true, message: "" });
//   const [allowCloseForm, setAllowCloseForm] = useState(false);

//   // When initialData changes, fill the form
//   useEffect(() => {
//     if (initialData) {
//       setFormData({
//         username: initialData.username || "",
//         email: initialData.email || "",
//         phone: initialData.phone || "",
//         nic: initialData.nic || "",
//         role: initialData.role || "User",
//         designation: initialData.designation || "",
//         address: initialData.address || "",
//         password: "" // always empty initially
//       });
//     }
//   }, [initialData]);

//   const validateForm = () => {
//     const errs = {};
//     if (!formData.username.trim()) errs.username = "Username is required";
//     if (!formData.email.trim()) errs.email = "Email is required";
//     else if (!/\S+@\S+\.\S+/.test(formData.email)) errs.email = "Invalid email";
//     if (!formData.phone.trim()) errs.phone = "Phone is required";
//     if (!formData.nic.trim()) errs.nic = "NIC is required";
//     if (!formData.designation.trim()) errs.designation = "Designation is required";
//     if (!formData.address.trim()) errs.address = "Address is required";

//     // Password optional but if filled, check length
//     if (formData.password && formData.password.length < 6) {
//       errs.password = "Password must be at least 6 characters";
//     }

//     setErrors(errs);
//     return Object.keys(errs).length === 0;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validateForm()) return;

//     // Prepare payload; remove password if empty (means no update)
//     const payload = { ...formData };
//     if (!formData.password) {
//       delete payload.password;
//     }

//     try {
//       const response = await axios.put(`http://localhost:8080/api/users/${userId}`, payload, {
//         headers: { "Content-Type": "application/json" }
//       });

//       setPopup({ show: true, success: true, message: "User updated successfully!" });
//       onSave(response.data);
//       setAllowCloseForm(true);
//     } catch (error) {
//       console.error("Error updating user:", error);
//       setPopup({ show: true, success: false, message: "User update unsuccessful." });
//       setAllowCloseForm(false);
//     }
//   };

//   const closePopup = () => {
//     setPopup({ show: false, success: true, message: "" });
//     if (allowCloseForm) onClose();
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(f => ({ ...f, [name]: value }));
//     if (errors[name]) setErrors(prev => ({ ...prev, [name]: "" }));
//   };

//   return (
//     <>
//       {/* Popup */}
//       {popup.show && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center backdrop-blur-sm h-full">
//           <div className="bg-white p-8 rounded-xl w-96 text-center space-y-4 shadow-2xl">
//             {popup.success
//               ? <CheckCircle2 className="w-14 h-14 text-green-500 mx-auto" />
//               : <XCircle className="w-14 h-14 text-red-500 mx-auto" />}
//             <p className="text-lg font-semibold text-gray-800">{popup.message}</p>
//             <button
//               onClick={closePopup}
//               className="px-8 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
//             >
//               OK
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Form */}
//       <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center p-4 z-[50] h-full">
//         <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
//           <div className="flex justify-between p-6 bg-blue-100">
//             <h2 className="font-bold text-xl flex items-center gap-2">
//               <User /> Edit User
//             </h2>
//             <button onClick={() => !popup.show && onClose()}><X /></button>
//           </div>
//           <form onSubmit={handleSubmit} className="p-6 space-y-6">
//             <div className="grid md:grid-cols-2 gap-6">
//               <Input label="Username *" name="username" value={formData.username} onChange={handleChange} error={errors.username} />
//               <Input label="Email *" name="email" value={formData.email} onChange={handleChange} error={errors.email} />
//               <Input label="Phone *" name="phone" value={formData.phone} onChange={handleChange} error={errors.phone} />
//               <Input label="NIC *" name="nic" value={formData.nic} onChange={handleChange} error={errors.nic} />
//               <div>
//                 <label>Role</label>
//                 <select name="role" value={formData.role} onChange={handleChange} className="w-full rounded-lg border px-3 py-2">
//                   {roles.map(r => <option key={r}>{r}</option>)}
//                 </select>
//               </div>
//               <div>
//                 <label>Designation *</label>
//                 <select
//                   name="designation"
//                   value={formData.designation}
//                   onChange={handleChange}
//                   className={`w-full rounded-lg border px-3 py-2 ${errors.designation ? 'border-red-500' : 'border-gray-300'}`}
//                 >
//                   <option value="">Select designation</option>
//                   {designations.map(d => <option key={d}>{d}</option>)}
//                 </select>
//                 {errors.designation && <p className="text-xs text-red-500">{errors.designation}</p>}
//               </div>
//             </div>

//             <div>
//               <label>Address *</label>
//               <textarea
//                 name="address"
//                 className={`w-full rounded-lg border px-3 py-2 ${errors.address ? 'border-red-500' : 'border-gray-300'}`}
//                 value={formData.address}
//                 onChange={handleChange}
//                 rows="3"
//               />
//               {errors.address && <p className="text-xs text-red-500">{errors.address}</p>}
//             </div>

//             <div>
//               <label>New Password (optional)</label>
//               <input
//                 type="password"
//                 name="password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 className={`w-full rounded-lg border px-3 py-2 ${errors.password ? 'border-red-500' : 'border-gray-300'}`}
//               />
//               {errors.password && <p className="text-xs text-red-500">{errors.password}</p>}
//             </div>

//             <div className="flex justify-end gap-3 border-t pt-6">
//               <button type="button" onClick={() => !popup.show && onClose()} className="border px-6 py-2 rounded-lg">Cancel</button>
//               <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">Update User</button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </>
//   );
// };

// const Input = ({ label, name, value, onChange, error, type = "text" }) => (
//   <div>
//     <label className="block mb-1">{label}</label>
//     <input
//       type={type}
//       name={name}
//       value={value}
//       onChange={onChange}
//       className={`w-full border rounded-lg px-3 py-2 ${error ? 'border-red-500' : 'border-gray-300'}`}
//     />
//     {error && <p className="text-xs text-red-500">{error}</p>}
//   </div>
// );

// export default EditUserForm;

