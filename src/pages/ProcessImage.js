
import React, { useState } from 'react';
import { Box, TextField, Button, Typography, Alert, CircularProgress, Card, CardContent, Fade, IconButton, Tooltip } from '@mui/material';
import ClearIcon from '@mui/icons-material/Clear';
import axios from 'axios';

const ProcessImage = () => {
  const [imageUrl, setImageUrl] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setImageFile(file);
    setImageUrl(''); // Clear URL if file is selected
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(file);
    } else {
      setPreview(null);
    }
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setPreview(null);
  };

  const handleRemoveUrl = () => {
    setImageUrl('');
  };

  const handleUrlChange = (e) => {
    setImageUrl(e.target.value);
    setImageFile(null); // Clear file if URL is entered
    setPreview(null);
  };

  // Show preview for image URL if no file is selected
  const showUrlPreview = !imageFile && imageUrl && (imageUrl.startsWith('http://') || imageUrl.startsWith('https://'));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      let res;
      if (imageFile) {
        const formData = new FormData();
        formData.append('image', imageFile);
        res = await axios.post('/api/process-face-image/', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
      } else {
        res = await axios.post('/api/process-face-image/', { image: imageUrl });
      }
      setResult(res.data.message);
    } catch (err) {
      setError(err.response?.data?.message || 'Error processing image');
    } finally {
      setLoading(false);
    }
  };


  return (
    <Fade in timeout={700}>
      <Box maxWidth={500} mx="auto" mt={6}>
        <Card elevation={6} sx={{ borderRadius: 4, overflow: 'visible', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' }}>
          <CardContent>
            <Typography variant="h4" fontWeight={700} align="center" gutterBottom sx={{ letterSpacing: 1, color: '#2d3a4b' }}>
              Process Face Image
            </Typography>
            <form onSubmit={handleSubmit} encType="multipart/form-data" style={{ marginTop: 24 }}>
              <TextField
                label="Image URL"
                variant="outlined"
                fullWidth
                value={imageUrl}
                onChange={handleUrlChange}
                margin="normal"
                disabled={!!imageFile}
                sx={{ background: '#fff', borderRadius: 2 }}
              />
              <Button variant="outlined" component="label" sx={{ mt: 2, mb: 1, borderRadius: 2, fontWeight: 600 }} fullWidth color="secondary">
                {imageFile ? imageFile.name : 'Upload Image File'}
                <input type="file" accept="image/*" hidden onChange={handleFileChange} />
              </Button>
              {preview && (
                <Box display="flex" justifyContent="center" alignItems="center" mt={2} mb={2}>
                  <img src={preview} alt="Preview" style={{ maxWidth: 180, maxHeight: 180, borderRadius: 12, boxShadow: '0 4px 16px #0001' }} />
                  <Tooltip title="Remove image">
                    <IconButton onClick={handleRemoveImage} sx={{ ml: 1 }}>
                      <ClearIcon />
                    </IconButton>
                  </Tooltip>
                </Box>
              )}
              {!imageFile && showUrlPreview && (
                <Box display="flex" justifyContent="center" alignItems="center" mt={2} mb={2}>
                  <img src={imageUrl} alt="URL Preview" style={{ maxWidth: 180, maxHeight: 180, borderRadius: 12, boxShadow: '0 4px 16px #0001' }} onError={e => e.target.style.display='none'} />
                  <Tooltip title="Remove image URL">
                    <IconButton onClick={handleRemoveUrl} sx={{ ml: 1 }}>
                      <ClearIcon />
                    </IconButton>
                  </Tooltip>
                </Box>
              )}
              <Button type="submit" variant="contained" color="primary" disabled={loading} fullWidth sx={{ mt: 2, borderRadius: 2, fontWeight: 700, fontSize: 18, boxShadow: '0 2px 8px #1976d21a' }}>
                {loading ? <CircularProgress size={24} /> : 'Process'}
              </Button>
            </form>
            {result && <Alert severity="success" sx={{ mt: 3, fontWeight: 600 }}>{result}</Alert>}
            {error && <Alert severity="error" sx={{ mt: 3, fontWeight: 600 }}>{error}</Alert>}
          </CardContent>
        </Card>
      </Box>
    </Fade>
  );
};

export default ProcessImage;
