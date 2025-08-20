import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Box, Button, Card, CardContent, Container, Typography, 
  Fade, Grow, Slide, useTheme, Avatar 
} from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import PersonIcon from '@mui/icons-material/Person';
import { motion } from 'framer-motion';

const Login = () => {
  const [role, setRole] = useState('');
  const [hovered, setHovered] = useState(null);
  const navigate = useNavigate();
  const { login } = useAuth();
  const theme = useTheme();

  const handleLogin = (selectedRole) => {
    setRole(selectedRole);
    setTimeout(() => {
      login(selectedRole);
      navigate(`/${selectedRole}`);
    }, 500); // Delay to allow animation to complete
  };

  return (
    <Fade in={true} timeout={800}>
      <Container maxWidth="sm" sx={{ 
        mt: 8,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '70vh'
      }}>
        {/* Animated Card */}
        <Grow in={true} timeout={1000}>
          <Card elevation={6} sx={{ 
            width: '100%',
            borderRadius: 4,
            background: 'linear-gradient(145deg, #ffffff, #f5f5f5)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
            overflow: 'hidden'
          }}>
            {/* Header with animated gradient */}
            <Box sx={{
              height: 8,
              background: 'linear-gradient(90deg, #3f51b5, #2196f3)',
              backgroundSize: '200% 200%',
              animation: 'gradient 3s ease infinite',
              '@keyframes gradient': {
                '0%': { backgroundPosition: '0% 50%' },
                '50%': { backgroundPosition: '100% 50%' },
                '100%': { backgroundPosition: '0% 50%' }
              }
            }} />
            
            <CardContent sx={{ p: 4 }}>
              {/* Logo and Title */}
              <Box sx={{ 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center',
                mb: 4
              }}>
                <motion.div
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  transition={{ 
                    type: 'spring',
                    stiffness: 300,
                    damping: 10
                  }}
                >
                  <Avatar sx={{ 
                    width: 80, 
                    height: 80, 
                    mb: 2,
                    bgcolor: theme.palette.primary.main,
                    boxShadow: theme.shadows[4]
                  }}>
                    <SchoolIcon sx={{ fontSize: 40 }} />
                  </Avatar>
                </motion.div>
                
                <Typography 
                  variant="h4" 
                  align="center" 
                  gutterBottom
                  sx={{ 
                    fontWeight: 700,
                    background: 'linear-gradient(90deg, #3f51b5, #2196f3)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                >
                  JNE College Portal
                </Typography>
                <Typography variant="subtitle1" color="text.secondary" align="center">
                  Select your login type
                </Typography>
              </Box>

              {/* Login Buttons */}
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'center', 
                gap: 4, 
                mt: 4,
                flexDirection: { xs: 'column', sm: 'row' }
              }}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onHoverStart={() => setHovered('student')}
                  onHoverEnd={() => setHovered(null)}
                >
                  <Button
                    variant={role === 'student' ? 'contained' : 'outlined'}
                    size="large"
                    startIcon={
                      <PersonIcon sx={{ 
                        transition: 'all 0.3s',
                        transform: hovered === 'student' ? 'rotate(-10deg)' : 'none'
                      }} />
                    }
                    onClick={() => handleLogin('student')}
                    sx={{ 
                      px: 4, 
                      py: 2,
                      minWidth: 200,
                      borderRadius: 2,
                      transition: 'all 0.3s',
                      boxShadow: role === 'student' ? theme.shadows[4] : 'none',
                      '&:hover': {
                        boxShadow: theme.shadows[6]
                      }
                    }}
                  >
                    Student Login
                  </Button>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onHoverStart={() => setHovered('college')}
                  onHoverEnd={() => setHovered(null)}
                >
                  <Button
                    variant={role === 'college' ? 'contained' : 'outlined'}
                    size="large"
                    startIcon={
                      <SchoolIcon sx={{ 
                        transition: 'all 0.3s',
                        transform: hovered === 'college' ? 'rotate(10deg)' : 'none'
                      }} />
                    }
                    onClick={() => handleLogin('college')}
                    sx={{ 
                      px: 4, 
                      py: 2,
                      minWidth: 200,
                      borderRadius: 2,
                      transition: 'all 0.3s',
                      boxShadow: role === 'college' ? theme.shadows[4] : 'none',
                      '&:hover': {
                        boxShadow: theme.shadows[6]
                      }
                    }}
                  >
                    College Login
                  </Button>
                </motion.div>
              </Box>
            </CardContent>
          </Card>
        </Grow>

        {/* Footer */}
        <Slide in={true} direction="up" timeout={1000}>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 4 }}>
            © {new Date().getFullYear()} JNE College. All rights reserved.
          </Typography>
        </Slide>
      </Container>
    </Fade>
  );
};

export default Login;