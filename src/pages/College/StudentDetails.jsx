import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import {
  Box, Container, Paper, Typography, List, ListItem,
  ListItemText, Chip, Divider, Stack, Avatar, useTheme,
  CircularProgress, Alert
} from '@mui/material';
import { 
  Person, Email, Phone, CardMembership, School,
  Numbers, Grade 
} from '@mui/icons-material';
import API from '../../utils/api';

const StudentDetails = () => {
  const { studentId } = useParams();
  const theme = useTheme();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStudentDetails();
  }, [studentId]);

  const fetchStudentDetails = async () => {
    try {
      setLoading(true);
      const response = await API.get(`/users/${studentId}`);
      setStudent(response.data);
      setError('');
    } catch (err) {
      console.error('Error fetching student details:', err);
      setError('Failed to load student details. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ py: 4, display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
        <CircularProgress />
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      </Container>
    );
  }

  if (!student) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Paper elevation={2} sx={{ p: 4, textAlign: 'center', borderRadius: 2 }}>
          <Typography variant="h6" color="error">
            Student not found
          </Typography>
        </Paper>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Avatar
          sx={{
            width: 80,
            height: 80,
            bgcolor: 'primary.main',
            fontSize: '2rem',
            fontWeight: 'bold',
            mb: 2,
            mx: 'auto'
          }}
        >
          {student.fullName?.charAt(0).toUpperCase()}
        </Avatar>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 600, color: 'primary.main' }}>
          Student Profile
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Complete academic and personal details
        </Typography>
      </Box>

      <Paper elevation={2} sx={{ p: 4, borderRadius: 3 }}>
        <Stack spacing={3}>
          {/* Personal Information Section */}
          <Box>
            <Typography variant="h6" sx={{ mb: 2, color: 'primary.main', display: 'flex', alignItems: 'center', gap: 1 }}>
              <Person /> Personal Information
            </Typography>
            <List disablePadding sx={{ bgcolor: theme.palette.grey[50], borderRadius: 2 }}>
              <ListItem sx={{ px: 3, py: 2 }}>
                <ListItemText 
                  primary="Student ID" 
                  secondary={student._id}
                  primaryTypographyProps={{ 
                    fontWeight: 600,
                    color: 'text.secondary',
                    fontSize: '0.9rem'
                  }}
                  secondaryTypographyProps={{ 
                    fontWeight: 500,
                    fontSize: '1.1rem'
                  }}
                />
                <Numbers sx={{ color: 'primary.main', ml: 1 }} />
              </ListItem>
              <Divider variant="middle" />
              
              <ListItem sx={{ px: 3, py: 2 }}>
                <ListItemText 
                  primary="Full Name" 
                  secondary={student.fullName}
                  primaryTypographyProps={{ 
                    fontWeight: 600,
                    color: 'text.secondary',
                    fontSize: '0.9rem'
                  }}
                  secondaryTypographyProps={{ 
                    fontWeight: 500,
                    fontSize: '1.1rem'
                  }}
                />
                <Person sx={{ color: 'primary.main', ml: 1 }} />
              </ListItem>
              <Divider variant="middle" />
              
              <ListItem sx={{ px: 3, py: 2 }}>
                <ListItemText 
                  primary="Email Address" 
                  secondary={student.email}
                  primaryTypographyProps={{ 
                    fontWeight: 600,
                    color: 'text.secondary',
                    fontSize: '0.9rem'
                  }}
                  secondaryTypographyProps={{ 
                    fontWeight: 500,
                    fontSize: '1.1rem'
                  }}
                />
                <Email sx={{ color: 'primary.main', ml: 1 }} />
              </ListItem>
              <Divider variant="middle" />
              
              <ListItem sx={{ px: 3, py: 2 }}>
                <ListItemText 
                  primary="Contact Number" 
                  secondary={student.contactNumber}
                  primaryTypographyProps={{ 
                    fontWeight: 600,
                    color: 'text.secondary',
                    fontSize: '0.9rem'
                  }}
                  secondaryTypographyProps={{ 
                    fontWeight: 500,
                    fontSize: '1.1rem'
                  }}
                />
                <Phone sx={{ color: 'primary.main', ml: 1 }} />
              </ListItem>
            </List>
          </Box>

          {/* Academic Information Section */}
          <Box>
            <Typography variant="h6" sx={{ mb: 2, color: 'primary.main', display: 'flex', alignItems: 'center', gap: 1 }}>
              <School /> Academic Information
            </Typography>
            <List disablePadding sx={{ bgcolor: theme.palette.grey[50], borderRadius: 2 }}>
              <ListItem sx={{ px: 3, py: 2 }}>
                <ListItemText 
                  primary="Qualification" 
                  secondary={student.preQualification}
                  primaryTypographyProps={{ 
                    fontWeight: 600,
                    color: 'text.secondary',
                    fontSize: '0.9rem'
                  }}
                  secondaryTypographyProps={{ 
                    fontWeight: 500,
                    fontSize: '1.1rem'
                  }}
                />
                <School sx={{ color: 'primary.main', ml: 1 }} />
              </ListItem>
              <Divider variant="middle" />
              
              <ListItem sx={{ px: 3, py: 2 }}>
                <ListItemText 
                  primary="10th Marks (%)" 
                  secondary={student.tenthMarks}
                  primaryTypographyProps={{ 
                    fontWeight: 600,
                    color: 'text.secondary',
                    fontSize: '0.9rem'
                  }}
                  secondaryTypographyProps={{ 
                    fontWeight: 500,
                    fontSize: '1.1rem'
                  }}
                />
                <Grade sx={{ color: 'primary.main', ml: 1 }} />
              </ListItem>
              <Divider variant="middle" />
              
              <ListItem sx={{ px: 3, py: 2 }}>
                <ListItemText 
                  primary="12th Marks (%)" 
                  secondary={student.twelthMarks}
                  primaryTypographyProps={{ 
                    fontWeight: 600,
                    color: 'text.secondary',
                    fontSize: '0.9rem'
                  }}
                  secondaryTypographyProps={{ 
                    fontWeight: 500,
                    fontSize: '1.1rem'
                  }}
                />
                <Grade sx={{ color: 'primary.main', ml: 1 }} />
              </ListItem>
              <Divider variant="middle" />
              
              <ListItem sx={{ px: 3, py: 2 }}>
                <ListItemText 
                  primary="CGPA" 
                  secondary={student.cgpa}
                  primaryTypographyProps={{ 
                    fontWeight: 600,
                    color: 'text.secondary',
                    fontSize: '0.9rem'
                  }}
                  secondaryTypographyProps={{ 
                    fontWeight: 500,
                    fontSize: '1.1rem',
                    color: student.cgpa >= 9 ? 'success.main' : 'primary.main'
                  }}
                />
                <School sx={{ color: 'primary.main', ml: 1 }} />
              </ListItem>
            </List>
          </Box>

          {/* Certificates Section */}
          <Box>
            <Typography variant="h6" sx={{ mb: 2, color: 'primary.main', display: 'flex', alignItems: 'center', gap: 1 }}>
              <CardMembership /> Certifications
            </Typography>
            <Box sx={{ 
              bgcolor: theme.palette.grey[50], 
              p: 3, 
              borderRadius: 2,
              textAlign: 'center'
            }}>
              {student.certifications ? (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'center' }}>
                  <Chip 
                    label={student.certifications} 
                    color="primary" 
                    size="medium"
                    variant="filled"
                    sx={{ 
                      fontWeight: 500,
                      px: 1,
                      py: 2,
                      fontSize: '1rem'
                    }}
                  />
                </Box>
              ) : (
                <Typography variant="body2" color="text.secondary">
                  No certificates available
                </Typography>
              )}
            </Box>
          </Box>
        </Stack>
      </Paper>
    </Container>
  );
};

export default StudentDetails;