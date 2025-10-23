import { createRoot } from 'react-dom/client'
import './index.css'
import DoctorsPage from './pages/DoctorsPage.tsx'
import CreateDoctor from './pages/CreateDoctor.tsx'
import UpdateDoctor from './pages/UpdateDoctor.tsx'
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import Login from './pages/LoginPage.tsx'
import ProtectedRoute from './auth/ProtectRoute.tsx'
import React from 'react'


const router = createBrowserRouter([
  
  { path: "/login", element: <Login /> },

 
  {
    path: "/admin",
    element: <ProtectedRoute roles={["Admin"]} />,
    children: [
      { path: "doctorpost", element: <CreateDoctor /> },    
      { path: "doctorupdate", element: <UpdateDoctor /> }, 
      { path: "doctors", element: <DoctorsPage /> },        
      { index: true, element: <Navigate to="doctors" /> }  
    ]
  },

  {
    path: "/doctor",
    element: <ProtectedRoute roles={["Doctor"]} />,
    children: [
      { path: "doctorupdate", element: <UpdateDoctor /> }, 
      { path: "doctors", element: <DoctorsPage /> },        
      { index: true, element: <Navigate to="doctors" /> }
    ]
  },

 
  { path: "*", element: <Navigate to="/login" /> }
]);


createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
