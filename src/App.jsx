import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home'; 
import Dashboard from './pages/Dashboard';
import ResetPassword from './pages/ResetPassword';
import UserManage from './pages/UserManage';
import UserManageFirst from './pages/UserManageFirst';
import BarCodeWelcomePage from './pages/BarCodeWelcomePage';
import BarCodeScanningTips from './pages/BarCodeScanningTips';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard/>} />
        <Route path="/resetpassword" element={<ResetPassword/>} />
        <Route path="/login" element={<Home />} />
        <Route path="/usermanage" element={<UserManageFirst/>} />
        <Route path="/usermanage/:id" element={<UserManage />} />
        <Route path="/BarCodeWelcomePage" element={<BarCodeWelcomePage />} />
        <Route path="/BarCodeScanningTips" element={<BarCodeScanningTips />} />
        {/* Add more routes as needed */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
