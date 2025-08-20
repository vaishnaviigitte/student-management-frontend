import { Outlet, Link, useNavigate } from 'react-router-dom';
import { 
  AppBar, Toolbar, Button, Container, Box, Typography, 
  Avatar, Fade, Grow, Slide
} from '@mui/material';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import SchoolIcon from '@mui/icons-material/School';

const Layout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Animated AppBar */}
      <Slide in={true} direction="down">
        <AppBar 
          position="static" 
          sx={{ 
            background: 'linear-gradient(135deg, #3f51b5 0%, #283593 100%)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
          }}
        >
          <Toolbar sx={{ justifyContent: 'space-between' }}>
            {/* Logo with animation */}
            <Box 
              component={motion.div}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              sx={{ display: 'flex', alignItems: 'center' }}
            >
              <SchoolIcon sx={{ 
                fontSize: 32, 
                mr: 1.5,
                color: 'white',
                filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))'
              }} />
              <Typography 
                variant="h6" 
                component={Link} 
                to="/"
                sx={{ 
                  fontWeight: 700,
                  letterSpacing: 1,
                  textDecoration: 'none',
                  color: 'white',
                  textShadow: '0 2px 4px rgba(0,0,0,0.2)',
                  '&:hover': {
                    textShadow: '0 4px 8px rgba(0,0,0,0.3)'
                  }
                }}
              >
                MGM University
              </Typography>
            </Box>

            {user && (
              <Box 
                component={motion.div}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                sx={{ display: 'flex', alignItems: 'center', gap: 2,}}
              >
                <Button 
                  color="inherit" 
                  component={Link} 
                  to={`/${user.role}`}
                  sx={{
                    fontWeight: 600,
                    textTransform: 'none',
                    fontSize: '1rem',
                    '&:hover': {
                      backgroundColor: 'rgba(255,255,255,0.1)'
                    }
                  }}
                >
                  Home
                </Button>
                
                {user.role === 'student' && (
                  <>
                    <Button 
                      color="inherit" 
                      component={Link} 
                      to="/student/contact"
                      sx={{
                        fontWeight: 600,
                        textTransform: 'none',
                        fontSize: '1rem',
                        '&:hover': {
                          backgroundColor: 'rgba(255,255,255,0.1)'
                        }
                      }}
                    >
                      Contact
                    </Button>
                    <Button 
                      color="inherit" 
                      component={Link} 
                      to="/student/registration"
                      sx={{
                        fontWeight: 600,
                        textTransform: 'none',
                        fontSize: '1rem',
                        '&:hover': {
                          backgroundColor: 'rgba(255,255,255,0.1)'
                        }
                      }}
                    >
                      Registration
                    </Button>
                  </>
                )}
                
                <Box 
                  component={motion.div}
                  whileHover={{ scale: 1.05 }}
                  sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    ml: 2,
                    cursor: 'pointer'
                  }}
                >
                  <Avatar 
                    sx={{ 
                      width: 36, 
                      height: 36, 
                      bgcolor: 'secondary.main',
                      mr: 1,
                      boxShadow: '0 2px 10px rgba(0,0,0,0.2)'
                    }}
                  >
                    {user.role.charAt(0).toUpperCase()}
                  </Avatar>
                  <Button 
                    color="inherit" 
                    onClick={handleLogout}
                    sx={{
                      fontWeight: 600,
                      textTransform: 'none',
                      fontSize: '1rem',
                      '&:hover': {
                        backgroundColor: 'rgba(255,255,255,0.1)'
                      }
                    }}
                  >
                    Logout
                  </Button>
                </Box>
              </Box>
            )}
          </Toolbar>
        </AppBar>
      </Slide>

      {/* Main Content with subtle fade animation */}
      <Fade in={true} timeout={800}>
        <Container 
          maxWidth="xl" 
          component="main"
          sx={{ 
            flex: 1,
            py: 10,
            px: { xs: 2, sm: 4, md: 6 },
            display: 'flex',
            flexDirection: 'column',
            borderRadius:'8',
          }}
        >
          <Outlet />
        </Container>
      </Fade>

      {/* Footer with grow animation */}
      <Grow in={true}>
        <Box 
          component="footer" 
          sx={{ 
            py: 3,
            px: 2,
            backgroundColor: 'primary.dark',
            color: 'white',
            textAlign: 'center'
          }}
        >
          <Typography variant="body2">
            © {new Date().getFullYear()} MGM University Portal. All rights reserved.
          </Typography>
        </Box>
      </Grow>
    </Box>
  );
};

export default Layout;