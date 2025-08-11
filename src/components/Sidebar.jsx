// // src/components/Sidebar.jsx
// import React from 'react';
// import {Home,User,Settings,LogOut,BarChart2,Shield,} from 'lucide-react';
// import { NavLink } from 'react-router-dom';

// const Sidebar = () => {
//   return (
//     <div className="hidden lg:flex flex-col w-64 h-screen bg-gradient-to-br from-blue-500 to-blue-950 text-white shadow-lg fixed">
//       {/* Logo Section */}
//       <div className="flex items-center justify-center h-20 border-b border-blue-700">
//         <h1 className="text-2xl font-bold">QR System</h1>
//       </div>

//       {/* Navigation Links */}
//       <nav className="flex-1 px-4 py-6 space-y-4">
//         <SidebarLink to="/dashboard" icon={<Home size={18} />} label="Dashboard" />
//         <SidebarLink icon={<User size={18} />} label="Users" />
//         <SidebarLink icon={<BarChart2 size={18} />} label="Reports" />
//         <SidebarLink icon={<Shield size={18} />} label="Security" />
//         <SidebarLink icon={<Settings size={18} />} label="Settings" />
//       </nav>

//       {/* Footer / Logout */}
//       <div className="border-t border-blue-700 px-4 py-4">
//         <SidebarLink icon={<LogOut size={18} />} label="Logout" />
//       </div>
//     </div>
//   );
// };

// const SidebarLink = ({ icon, label }) => (
//   <div className="flex items-center space-x-3 px-4 py-2 rounded-md hover:bg-blue-700 cursor-pointer transition-colors">
//     {icon}
//     <span>{label}</span>
//   </div>
// );

// export default Sidebar;


// import React from 'react';
// import {
//   Home,
//   User,
//   Settings,
//   LogOut,
//   BarChart2,
//   Shield,
// } from 'lucide-react';
// import { NavLink } from 'react-router-dom';

// const Sidebar = () => {
//   return (
//     <div className="hidden lg:flex flex-col w-64 h-screen bg-indigo-950 text-white shadow-lg fixed">
//       {/* Logo Section */}
//       <div className="flex items-center justify-center h-20 ">
//         <h1 className="text-2xl font-bold">QR System</h1>
//       </div>

//       {/* Navigation Links */}
//       <nav className="flex-1 px-4 py-6 space-y-4">
//         <SidebarLink to="/dashboard" icon={<Home size={18} />} label="Dashboard" />
//         <SidebarLink to="/usermanage" icon={<User size={18} />} label="Users" />
//         <SidebarLink to="/reports" icon={<BarChart2 size={18} />} label="Reports" />
//         <SidebarLink to="/security" icon={<Shield size={18} />} label="Enter Package Details" />
//         <SidebarLink to="/settings" icon={<Settings size={18} />} label="aaaaaaa" />
//       </nav>


    
//       {/* Logout Button */}
//         <div className="px-4 py-4 mt-auto">
//         <NavLink
//             to="/logout"
//             className="flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-md shadow-md transition duration-300"
//         >
//             <LogOut size={18} />
//             <span>Logout</span>
//         </NavLink>
//         </div>
//     </div>
//   );
// };

// const SidebarLink = ({ to,icon, label }) => (
//   <NavLink to={to} className={({ isActive }) =>
//       `flex items-center space-x-3 px-4 py-2 rounded-md transition-colors ${
//         isActive ? 'bg-blue-300 font-semibold' : 'hover:bg-blue-500'
//       }`
//     }
//   >
//     {icon}
//     <span>{label}</span>
//   </NavLink>
// );

// export default Sidebar;







import React from 'react';
import { Home, User, ScanBarcode, LogOut, BarChart2, Shield } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  // get logged-in user
  const storedUser = JSON.parse(localStorage.getItem('user'));
  const role = storedUser?.role;

  return (
    <div className="hidden lg:flex flex-col w-64 h-screen bg-indigo-950 text-white shadow-lg fixed">
      <div className="flex items-center justify-center h-20 ">
        <h1 className="text-2xl font-bold">QR System</h1>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-4">
        <SidebarLink to="/dashboard" icon={<Home size={18} />} label="Dashboard" />

        {/* Only show Users link when admin */}
        {role === 'Admin' && (
          <SidebarLink to="/usermanage" icon={<User size={18} />} label="Users" />
        )}

        <SidebarLink to="/reports" icon={<BarChart2 size={18} />} label="Reports" />
        <SidebarLink to="/security" icon={<Shield size={18} />} label="Enter Package Details" />
        <SidebarLink to="/settings" icon={<ScanBarcode size={18} />} label="Scan Barcode" />
        {role === 'Admin' && (
          <SidebarLink to="/useraccess" icon={<User size={18} />} label="User Access" />
        )}
      </nav>

      <div className="px-4 py-4 mt-auto">
        <NavLink
          to="/logout"
          className="flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-md shadow-md transition duration-300"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </NavLink>
      </div>
    </div>
  );
};

const SidebarLink = ({ to, icon, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center space-x-3 px-4 py-2 rounded-md transition-colors ${
        isActive ? 'bg-blue-300 font-semibold' : 'hover:bg-blue-500'
      }`
    }
  >
    {icon}
    <span>{label}</span>
  </NavLink>
);

export default Sidebar;



































































































// import React, { useState } from 'react';
// import {
//   Home,
//   User,
//   Settings,
//   LogOut,
//   BarChart2,
//   Shield,
// } from 'lucide-react';
// import { NavLink, useNavigate } from 'react-router-dom';
// import Loading from '../components/Loading';  // ✅ import loader

// const Sidebar = () => {
//   const navigate = useNavigate();
//   const [loading, setLoading] = useState(false);

//   // custom navigation with loading
//   const handleNavClick = (path) => {
//     setLoading(true);
//     setTimeout(() => {
//       navigate(path);
//       setLoading(false);
//     }, 2000);             // ✅ 2 seconds timeout
//   };

//   return (
//     <>
//       {loading && <Loading />}   {/* show loader while loading=true */}

//       <div className="hidden lg:flex flex-col w-64 h-screen bg-gradient-to-b from-indigo-950 to-indigo-800 text-white shadow-lg fixed">
//         <div className="flex items-center justify-center h-20 ">
//           <h1 className="text-2xl font-bold">QR System</h1>
//         </div>

//         {/* Navigation Links */}
//         <nav className="flex-1 px-4 py-6 space-y-4">
//           <SidebarLink onClick={() => handleNavClick("/dashboard")} icon={<Home size={18} />} label="Dashboard" />
//           <SidebarLink onClick={() => handleNavClick("/usermanage")} icon={<User size={18} />} label="Users" />
//           <SidebarLink onClick={() => handleNavClick("/reports")} icon={<BarChart2 size={18} />} label="Reports" />
//           <SidebarLink onClick={() => handleNavClick("/security")} icon={<Shield size={18} />} label="Enter Package Details" />
//           <SidebarLink onClick={() => handleNavClick("/settings")} icon={<Settings size={18} />} label="aaaaaaa" />
//         </nav>

//         <div className="px-4 py-4 mt-auto">
//           <SidebarLink onClick={() => handleNavClick("/logout")} icon={<LogOut size={18} />} label="Logout" danger />
//         </div>
//       </div>
//     </>
//   );
// };

// const SidebarLink = ({ onClick, icon, label, danger }) => (
//   <div
//     onClick={onClick}
//     className={`
//       flex items-center space-x-3 px-4 py-2 rounded-md cursor-pointer transition-colors
//       ${danger ? 'bg-red-600 hover:bg-red-700' : 'hover:bg-blue-500'}
//     `}
//   >
//     {icon}
//     <span>{label}</span>
//   </div>
// );

// export default Sidebar;
