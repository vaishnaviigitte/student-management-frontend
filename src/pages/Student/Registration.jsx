import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Box, Button, Container, TextField, Typography, Paper, FormControl, 
  FormLabel, MenuItem, Grid, Checkbox, FormGroup, Divider, Snackbar, Alert,
  FormControlLabel as MuiFormControlLabel, InputAdornment, IconButton,
  Avatar, useTheme, Fade, Stepper, Step, StepLabel, CircularProgress
} from '@mui/material';
import { Visibility, VisibilityOff, Person, School, CardMembership } from '@mui/icons-material';
import API from '../../utils/api'; // Import your API utility

const StudentRegistration = () => {
  const theme = useTheme();
  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '', // Changed from 'name' to match backend
    address: '',
    email: '',
    contactNumber: '', // Changed from 'contact' to match backend
    password: '',
    showPassword: false,
    preQualification: '',
    tenthMarks: '',
    twelthMarks: '', // Changed from 'twelfthMarks' to match backend
    cgpa: '',
    certifications: '' // Changed from object to string to match backend
  });

  const [errors, setErrors] = useState({});
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('success');
  const navigate = useNavigate();

  const steps = ['Personal Information', 'Academic Information', 'Certifications'];

  const handleNext = () => {
    if (validateCurrentStep()) {
      setActiveStep((prevStep) => prevStep + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  const handleCertificateChange = (e) => {
    const { name, checked } = e.target;
    const certificate = name === 'aiMl' ? 'AI & ML' : name.charAt(0).toUpperCase() + name.slice(1);
    
    setFormData(prev => ({
      ...prev,
      certifications: checked ? certificate : ''
    }));
  };

  const handleTogglePassword = () => {
    setFormData(prev => ({
      ...prev,
      showPassword: !prev.showPassword
    }));
  };

  const validateCurrentStep = () => {
    const newErrors = {};
    
    if (activeStep === 0) {
      if (!formData.fullName) newErrors.fullName = 'Name is required';
      if (!formData.email) {
        newErrors.email = 'Email is required';
      } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
        newErrors.email = 'Email is invalid';
      }
      if (!formData.address) newErrors.address = 'Address is required';
      if (!formData.contactNumber) {
        newErrors.contactNumber = 'Contact is required';
      } else if (!/^\d{10}$/.test(formData.contactNumber)) {
        newErrors.contactNumber = 'Contact must be 10 digits';
      }
      if (!formData.password) {
        newErrors.password = 'Password is required';
      } else if (formData.password.length < 8) {
        newErrors.password = 'Password must be at least 8 characters';
      }
    } else if (activeStep === 1) {
      if (!formData.preQualification) newErrors.preQualification = 'Qualification is required';
      if (!formData.tenthMarks) {
        newErrors.tenthMarks = '10th Marks are required';
      } else if (formData.tenthMarks < 0 || formData.tenthMarks > 100) {
        newErrors.tenthMarks = 'Marks must be between 0-100';
      }
      if (!formData.twelthMarks) {
        newErrors.twelthMarks = '12th Marks are required';
      } else if (formData.twelthMarks < 0 || formData.twelthMarks > 100) {
        newErrors.twelthMarks = 'Marks must be between 0-100';
      }
      if (formData.cgpa && (formData.cgpa < 0 || formData.cgpa > 10)) {
        newErrors.cgpa = 'CGPA must be between 0-10';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (validateCurrentStep()) {
      try {
        setLoading(true);
        
        // Prepare data for backend (matching your User model)
        const registrationData = {
          fullName: formData.fullName,
          email: formData.email,
          address: formData.address,
          contactNumber: formData.contactNumber,
          password: formData.password,
          preQualification: formData.preQualification,
          tenthMarks: parseFloat(formData.tenthMarks),
          twelthMarks: parseFloat(formData.twelthMarks),
          cgpa: formData.cgpa ? parseFloat(formData.cgpa) : 0,
          certifications: formData.certifications
        };

        console.log('Sending data to backend:', registrationData);

        // Send data to your backend API
        const response = await API.post('/auth/register', registrationData);
        
        console.log('Registration successful:', response.data);
        
        setSnackbarMessage('Registration successful!');
        setSnackbarSeverity('success');
        setOpenSnackbar(true);
        
        // Reset form
        setFormData({
          fullName: '',
          address: '',
          email: '',
          contactNumber: '',
          password: '',
          showPassword: false,
          preQualification: '',
          tenthMarks: '',
          twelthMarks: '',
          cgpa: '',
          certifications: ''
        });
        
        // Redirect to login or dashboard after successful registration
        setTimeout(() => {
          navigate('/student'); // Or wherever you want to redirect
        }, 2000);
        
      } catch (error) {
        console.error('Registration error:', error);
        
        let errorMessage = 'Registration failed. Please try again.';
        if (error.response?.data?.message) {
          errorMessage = error.response.data.message;
        } else if (error.response?.data?.error?.errmsg?.includes('duplicate key')) {
          errorMessage = 'Email or contact number already exists';
        }
        
        setSnackbarMessage(errorMessage);
        setSnackbarSeverity('error');
        setOpenSnackbar(true);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Fade in={true} timeout={500}>
            <Box>
              <Typography variant="h5" sx={{ mb: 3, color: 'primary.main', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 1 }}>
                <Person /> Personal Information
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Full Name"
                    name="fullName" // Changed to match backend
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    error={!!errors.fullName}
                    helperText={errors.fullName}
                    variant="outlined"
                    size="medium"
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    error={!!errors.email}
                    helperText={errors.email}
                    variant="outlined"
                    size="medium"
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    error={!!errors.address}
                    helperText={errors.address}
                    multiline
                    rows={3}
                    variant="outlined"
                    size="medium"
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Contact Number"
                    name="contactNumber" // Changed to match backend
                    value={formData.contactNumber}
                    onChange={handleChange}
                    required
                    error={!!errors.contactNumber}
                    helperText={errors.contactNumber}
                    variant="outlined"
                    size="medium"
                    inputProps={{ maxLength: 10 }}
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Password"
                    name="password"
                    type={formData.showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={handleChange}
                    required
                    error={!!errors.password}
                    helperText={errors.password}
                    variant="outlined"
                    size="medium"
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton onClick={handleTogglePassword} edge="end">
                            {formData.showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>
              </Grid>
            </Box>
          </Fade>
        );

      case 1:
        return (
          <Fade in={true} timeout={500}>
            <Box>
              <Typography variant="h5" sx={{ mb: 3, color: 'primary.main', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 1 }}>
                <School /> Academic Information
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    select
                    label="Pre-Qualification"
                    name="preQualification"
                    value={formData.preQualification}
                    onChange={handleChange}
                    required
                    error={!!errors.preQualification}
                    helperText={errors.preQualification}
                    variant="outlined"
                    size="medium"
                  >
                    <MenuItem value="High School">High School</MenuItem>
                    <MenuItem value="Diploma">Diploma</MenuItem>
                    <MenuItem value="Bachelor's Degree">Bachelor's Degree</MenuItem>
                    <MenuItem value="Master's Degree">Master's Degree</MenuItem>
                  </TextField>
                </Grid>

                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    label="10th Marks (%)"
                    name="tenthMarks"
                    type="number"
                    value={formData.tenthMarks}
                    onChange={handleChange}
                    required
                    error={!!errors.tenthMarks}
                    helperText={errors.tenthMarks}
                    variant="outlined"
                    size="medium"
                    inputProps={{ min: 0, max: 100, step: 0.01 }}
                  />
                </Grid>

                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    label="12th Marks (%)"
                    name="twelthMarks" // Changed to match backend
                    type="number"
                    value={formData.twelthMarks}
                    onChange={handleChange}
                    required
                    error={!!errors.twelthMarks}
                    helperText={errors.twelthMarks}
                    variant="outlined"
                    size="medium"
                    inputProps={{ min: 0, max: 100, step: 0.01 }}
                  />
                </Grid>

                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    label="CGPA"
                    name="cgpa"
                    type="number"
                    value={formData.cgpa}
                    onChange={handleChange}
                    error={!!errors.cgpa}
                    helperText={errors.cgpa}
                    variant="outlined"
                    size="medium"
                    inputProps={{ min: 0, max: 10, step: 0.1 }}
                  />
                </Grid>
              </Grid>
            </Box>
          </Fade>
        );

      case 2:
        return (
          <Fade in={true} timeout={500}>
            <Box>
              <Typography variant="h5" sx={{ mb: 3, color: 'primary.main', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 1 }}>
                <CardMembership /> Certifications
              </Typography>
              <FormControl component="fieldset" fullWidth>
                <FormGroup row sx={{ gap: 3, flexWrap: 'wrap' }}>
                  {['python', 'java', 'aiMl'].map((cert) => (
                    <Paper key={cert} elevation={2} sx={{ p: 3, borderRadius: 2, minWidth: 140 }}>
                      <MuiFormControlLabel
                        control={
                          <Checkbox
                            checked={formData.certifications === (cert === 'aiMl' ? 'AI & ML' : cert.charAt(0).toUpperCase() + cert.slice(1))}
                            onChange={handleCertificateChange}
                            name={cert}
                            color="primary"
                            size="large"
                          />
                        }
                        label={
                          <Typography variant="body1" sx={{ textTransform: 'capitalize', fontWeight: 500 }}>
                            {cert === 'aiMl' ? 'AI & ML' : cert}
                          </Typography>
                        }
                      />
                    </Paper>
                  ))}
                </FormGroup>
              </FormControl>
            </Box>
          </Fade>
        );

      default:
        return <div>Unknown step</div>;
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header with Logo */}
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4, textAlign: 'center' }}>
        <Avatar
          src="https://ssc.edu.in/user/images/admissions-message-logo.jpg"
          alt="College Logo"
          sx={{ 
            width: 120, 
            height: 120, 
            mb: 3,
            boxShadow: 3,
            border: `3px solid ${theme.palette.primary.main}`
          }}
          variant="rounded"
        />
        
        <Typography 
          variant="h3" 
          gutterBottom
          sx={{ 
            fontWeight: 800,
            background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            mb: 1
          }}
        >
          Student Registration
        </Typography>
      </Box>

      <Paper elevation={4} sx={{ p: 4, borderRadius: 3 }}>
        {/* Stepper */}
        <Stepper activeStep={activeStep} sx={{ mb: 5 }}>
          {steps.map((label, index) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {/* Current Step Content */}
        {renderStepContent(activeStep)}

        {/* Navigation Buttons */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
          <Button
            disabled={activeStep === 0}
            onClick={handleBack}
            variant="outlined"
            sx={{ minWidth: 120 }}
          >
            Back
          </Button>

          {activeStep === steps.length - 1 ? (
            <Button
              variant="contained"
              onClick={handleSubmit}
              disabled={loading}
              sx={{ 
                minWidth: 120,
                background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`
              }}
            >
              {loading ? <CircularProgress size={24} /> : 'Submit'}
            </Button>
          ) : (
            <Button
              variant="contained"
              onClick={handleNext}
              sx={{ minWidth: 120 }}
            >
              Next
            </Button>
          )}
        </Box>
      </Paper>

      <Snackbar
        open={openSnackbar}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbarSeverity} sx={{ width: '100%' }}>
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default StudentRegistration;