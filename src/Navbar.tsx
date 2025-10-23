
import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { tokenstore } from './Auth/tokenstore';

export default function Navbar() {
  const navigate = useNavigate();
  const role = tokenstore.getRole();
  const token = tokenstore.get();

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login', { replace: true });
  };

  return (
    <AppBar position="static" sx={{ backgroundColor: '#1976d2' }}>
      <Toolbar>
        <Typography
          variant="h6"
          sx={{ flexGrow: 1, cursor: 'pointer' }}
          onClick={() => {
            if (role === 'Admin') navigate('/admin/doctors');
            else if (role === 'Doctor') navigate('/doctor/doctors');
          }}
        >
          🩺 Doctor Management System
        </Typography>

        {token && (
          <Box>
            {/* Admin-specific buttons */}
            {role === 'Admin' && (
              <>
                <Button color="inherit" onClick={() => navigate('/admin/doctorpost')}>
                  Add Doctor
                </Button>
                <Button color="inherit" onClick={() => navigate('/admin/doctorupdate')}>
                  Update Doctor
                </Button>
                <Button color="inherit" onClick={() => navigate('/admin/doctors')}>
                  View Doctors
                </Button>
              </>
            )}

            {/* Doctor-specific buttons */}
            {role === 'Doctor' && (
              <>
                <Button color="inherit" onClick={() => navigate('/doctor/doctorupdate')}>
                  Update Doctor
                </Button>
                <Button color="inherit" onClick={() => navigate('/doctor/doctors')}>
                  View Doctors
                </Button>
              </>
            )}

            <Button color="inherit" onClick={handleLogout}>
              Logout
            </Button>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
}
