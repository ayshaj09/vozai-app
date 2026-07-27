import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Landing from '@/pages/Landing.jsx';
import Login from '@/pages/Login.jsx';
import Register from '@/pages/Register.jsx';
import DashboardLayout from '@/components/dashboard/DashboardLayout.jsx';
import Overview from '@/pages/dashboard/Overview.jsx';
import Menu from '@/pages/dashboard/Menu.jsx';
import Kitchen from '@/pages/dashboard/Kitchen.jsx';
import Calls from '@/pages/dashboard/Calls.jsx';
import Settings from '@/pages/dashboard/Settings.jsx';
import ProtectedRoute from '@/components/ProtectedRoute.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Overview />} />
        <Route path="menu" element={<Menu />} />
        <Route path="kitchen" element={<Kitchen />} />
        <Route path="calls" element={<Calls />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
