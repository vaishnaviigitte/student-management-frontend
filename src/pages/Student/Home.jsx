import { Box, Typography, Paper, Container, Avatar, useTheme } from '@mui/material';
import { motion } from 'framer-motion';
import { Fade, Grow } from '@mui/material';

const StudentHome = () => {
  const theme = useTheme();

  return (
    <Fade in={true} timeout={800}>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Header with Logo */}
        <Grow in={true} timeout={1000}>
          <Box sx={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            mb: 4,
            textAlign: 'center'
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
              <Avatar
                src="https://ssc.edu.in/user/images/admissions-message-logo.jpg"
                alt="College Logo"
                sx={{ 
                  width: 120, 
                  height: 120, 
                  mb: 3,
                  boxShadow: theme.shadows[4]
                }}
                variant="rounded"
              />
            </motion.div>
            
            <Typography 
              variant="h3" 
              gutterBottom
              sx={{ 
                fontWeight: 700,
                background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 1
              }}
            >
              Welcome to Student Portal
            </Typography>
            <Typography variant="h6" color="text.secondary">
              Your gateway to academic success
            </Typography>
          </Box>
        </Grow>

        {/* Dashboard Card */}
        <Grow in={true} timeout={1200}>
          <Paper elevation={4} sx={{ 
            p: { xs: 3, md: 5 },
            mt: 2,
            borderRadius: 3,
            background: 'linear-gradient(to bottom right, #ffffff, #f8f9fa)',
            borderLeft: `6px solid ${theme.palette.primary.main}`,
            position: 'relative',
            overflow: 'hidden',
            '&:before': {
              content: '""',
              position: 'absolute',
              top: 0,
              right: 0,
              bottom: 0,
              width: '30%',
              background: `linear-gradient(to bottom, ${theme.palette.primary.light}, transparent)`,
              opacity: 0.1,
              zIndex: 0
            }
          }}>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, position: 'relative' }}>
              Student Dashboard
            </Typography>
            <Typography variant="body1" paragraph sx={{ position: 'relative' }}>
              This is your personalized dashboard. From here you can:
            </Typography>
            
            <Box 
              component="ul" 
              sx={{ 
                pl: 4, 
                position: 'relative',
                '& li': {
                  mb: 1.5,
                  position: 'relative',
                  pl: 2,
                  '&:before': {
                    content: '""',
                    position: 'absolute',
                    left: 0,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    backgroundColor: theme.palette.primary.main
                  }
                }
              }}
            >
              <motion.li
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                View and update your academic profile
              </motion.li>
              <motion.li
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                Contact college administration through our messaging system
              </motion.li>
              <motion.li
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                Complete your course registration and view academic progress
              </motion.li>
            </Box>

            {/* Quick Actions */}
            <Box sx={{ mt: 4, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <motion.div whileHover={{ scale: 1.03 }}>
                <Paper 
                  elevation={2} 
                  sx={{ 
                    p: 2, 
                    borderRadius: 2,
                    minWidth: 150,
                    cursor: 'pointer',
                    '&:hover': {
                      backgroundColor: theme.palette.primary.light,
                      color: 'white'
                    }
                  }}
                >
                  <Typography variant="body2" fontWeight={600}>
                    My Profile
                  </Typography>
                </Paper>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.03 }}>
                <Paper 
                  elevation={2} 
                  sx={{ 
                    p: 2, 
                    borderRadius: 2,
                    minWidth: 150,
                    cursor: 'pointer',
                    '&:hover': {
                    backgroundColor: theme.palette.secondary.light,
                    color: 'white'
                    }
                  }}
                >
                  <Typography variant="body2" fontWeight={600}>
                    My Courses
                  </Typography>
                </Paper>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.03 }}>
                <Paper 
                  elevation={2} 
                  sx={{ 
                    p: 2, 
                    borderRadius: 2,
                    minWidth: 150,
                    cursor: 'pointer',
                    '&:hover': {
                      backgroundColor: theme.palette.success.light,
                      color: 'white'
                    }
                  }}
                >
                  <Typography variant="body2" fontWeight={600}
>
                    Resources
                  </Typography>
                </Paper>
              </motion.div>
            </Box>
          </Paper>
        </Grow>
      </Container>
    </Fade>
  );
};

export default StudentHome;