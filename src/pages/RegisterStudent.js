
import React, { useState } from 'react';
import { Box, TextField, Button, Typography, Alert, CircularProgress } from '@mui/material';
import axios from 'axios';

const RegisterStudent = () => {
  const [form, setForm] = useState({
    name: '',
    enrollment_id: '',
    email: '',
    course: '',
    Id: ''
  });
  const [profileImage, setProfileImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setProfileImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(null);
    setError(null);
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        formData.append(key, value);
      });
      if (profileImage) {
        formData.append('ProfileImage', profileImage);
      }
      await axios.post('/Registration', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setSuccess('Student registered successfully!');
      setForm({ name: '', enrollment_number: '', email: '', course: '', Id: '' });
      setProfileImage(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to register student');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box maxWidth={500} mx="auto" mt={4}>
      <Typography variant="h5" gutterBottom>Register Student</Typography>
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <TextField label="Name" name="name" value={form.name} onChange={handleChange} fullWidth margin="normal" required />
  <TextField label="Enrollment ID" name="enrollment_id" value={form.enrollment_id} onChange={handleChange} fullWidth margin="normal" required />
        <TextField label="Email" name="email" value={form.email} onChange={handleChange} fullWidth margin="normal" required type="email" />
        <TextField label="Course" name="course" value={form.course} onChange={handleChange} fullWidth margin="normal" required />
        <TextField label="Id" name="Id" value={form.Id} onChange={handleChange} fullWidth margin="normal" required />
        <Button variant="contained" component="label" sx={{ mt: 2, mb: 1 }} fullWidth>
          {profileImage ? profileImage.name : 'Upload Profile Image'}
          <input type="file" accept="image/*" hidden onChange={handleFileChange} />
        </Button>
        <Button type="submit" variant="contained" color="primary" fullWidth disabled={loading} sx={{ mt: 2 }}>
          {loading ? <CircularProgress size={24} /> : 'Register'}
        </Button>
      </form>
      {success && <Alert severity="success" sx={{ mt: 2 }}>{success}</Alert>}
      {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
    </Box>
  );
};

export default RegisterStudent;
