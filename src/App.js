
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Container } from '@mui/material';

import ProcessImage from './pages/ProcessImage';
import Attendance from './pages/Attendance';
import Students from './pages/Students';
import RegisterStudent from './pages/RegisterStudent';

function App() {
  return (
    <Router>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Face Recognition Frontend
          </Typography>
          <Button color="inherit" component={Link} to="/">Process Image</Button>
          <Button color="inherit" component={Link} to="/attendance">Attendance</Button>
          <Button color="inherit" component={Link} to="/students">Students</Button>
          <Button color="inherit" component={Link} to="/register">Register Student</Button>
        </Toolbar>
      </AppBar>
      <Container sx={{ mt: 4 }}>
        <Routes>
          <Route path="/" element={<ProcessImage />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/students" element={<Students />} />
          <Route path="/register" element={<RegisterStudent />} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;
