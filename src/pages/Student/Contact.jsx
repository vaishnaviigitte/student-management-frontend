import { useState } from 'react';
import { 
  Box, Typography, Paper, Container, TextField, Button, 
  Avatar, useTheme, Divider 
} from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { Fade, Grow, Slide } from '@mui/material';

const StudentContact = () => {
  const theme = useTheme();
  const [formData, setFormData] = useState({
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log('Message sent:', formData);
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ subject: '', message: '' });
      
      // Reset success message after 3 seconds
      setTimeout(() => setSubmitSuccess(false), 3000);
    }, 1500);
  };

  return (
    <Fade in={true} timeout={500}>
      <Container maxWidth="md" sx={{ py:0 }}>
        {/* Header with Logo */}
        <Grow in={true} timeout={800}>
          <Box sx={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            mb: 2,
            textAlign: 'center'
          }}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <Avatar
                src="https://ssc.edu.in/user/images/admissions-message-logo.jpg"
                alt="College Logo"
                sx={{ 
                  width: 120, 
                  height: 100, 
                  mb: 3,
                  boxShadow: 3,
                  border: `3px solid ${theme.palette.primary.main}`
                }}
                variant="rounded"
              />
            </motion.div>
            
            <Typography 
              variant="h3" 
              gutterBottom
              sx={{ 
                fontWeight: 800,
                letterSpacing: 1,
                background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 1,
                textShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}
            >
              Contact Administration
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 500 }}>
              We're here to help with your questions and concerns
            </Typography>
          </Box>
        </Grow>

        {/* Contact Form */}
        <Grow in={true} timeout={1000}>
          <Paper elevation={4} sx={{ 
            p: { xs: 2, md: 1 },
            borderRadius: 3,
            background: 'linear-gradient(145deg, #ffffff, #fafafa)',
            boxShadow: '0 12px 40px rgba(0,0,0,0.1)',
            borderLeft: `4px solid ${theme.palette.primary.main}`,
            position: 'relative',
            overflow: 'hidden',
            '&:before': {
              content: '""',
              position: 'absolute',
              top: 0,
              right: 0,
              width: '40%',
              height: '100%',
              background: `linear-gradient(135deg, ${theme.palette.primary.light}20, transparent)`,
              zIndex: 0
            }
          }}>
            <Typography variant="h5" gutterBottom sx={{ 
              fontWeight: 700, 
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              color: theme.palette.primary.dark
            }}>
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Box component="span" sx={{ 
                  display: 'inline-flex',
                  fontSize: '2rem'
                }}>
                  ✉️
                </Box>
              </motion.div>
              Send us a message
            </Typography>
            
            <Divider sx={{ my: 3, borderColor: theme.palette.divider }} />
            
            <Box 
              component="form" 
              onSubmit={handleSubmit}
              sx={{ position: 'relative' }}
            >
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <TextField
                  fullWidth
                  label="Subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  variant="outlined"
                  size="medium"
                  sx={{ mb: 3 }}
                  InputProps={{
                    sx: {
                      borderRadius: 2,
                      backgroundColor: 'rgba(255,255,255,0.95)',
                      '&:focus-within': {
                        backgroundColor: 'rgba(255,255,255,1)'
                      }
                    }
                  }}
                />
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <TextField
                  fullWidth
                  label="Your Message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  multiline
                  rows={5}
                  required
                  variant="outlined"
                  size="medium"
                  sx={{ mb: 3 }}
                  InputProps={{
                    sx: {
                      borderRadius: 2,
                      backgroundColor: 'rgba(255,255,255,0.95)',
                      '&:focus-within': {
                        backgroundColor: 'rgba(255,255,255,1)'
                      }
                    }
                  }}
                />
              </motion.div>
              
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'flex-end',
                alignItems: 'center',
                gap: 3,
                mt: 4
              }}>
                <AnimatePresence>
                  {submitSuccess && (
                    <Slide direction="left" in={submitSuccess}>
                      <Typography 
                        color="success.main"
                        sx={{ 
                          display: 'flex',
                          alignItems: 'center',
                          fontWeight: 500,
                          fontSize: '1rem'
                        }}
                      >
                        ✓ Message sent successfully!
                      </Typography>
                    </Slide>
                  )}
                </AnimatePresence>
                
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button 
                    variant="contained" 
                    type="submit"
                    disabled={isSubmitting}
                    sx={{
                      px: 4,
                      py: 1.5,
                      borderRadius: 2,
                      fontWeight: 600,
                      textTransform: 'none',
                      fontSize: '1rem',
                      minWidth: 160,
                      boxShadow: theme.shadows[3],
                      background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
                      '&:hover': {
                        boxShadow: theme.shadows[6],
                        background: `linear-gradient(45deg, ${theme.palette.primary.dark}, ${theme.palette.primary.main})`
                      },
                      '&:disabled': {
                        background: theme.palette.grey[300]
                      }
                    }}
                  >
                    {isSubmitting ? (
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        >
                          ⏳
                        </motion.div>
                        Sending...
                      </Box>
                    ) : (
                      'Send Message'
                    )}
                  </Button>
                </motion.div>
              </Box>
            </Box>
          </Paper>
        </Grow>
      </Container>
    </Fade>
  );
};

export default StudentContact;