import { useState, useEffect } from 'react';
import { 
  Box, Button, Container, Paper, Table, TableBody, 
  TableCell, TableContainer, TableHead, TableRow, Typography,
  Avatar, Chip, useTheme, Grid, Card, CardContent
} from '@mui/material';
import { Link } from 'react-router-dom';
import { 
  Email, Phone, School, Visibility, 
  Group, TrendingUp, Star 
} from '@mui/icons-material';
import API from '../../utils/api';

export const mockStudents = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    contact: '1234567890',
    preQualification: "Bachelor's Degree",
    tenthMarks: '85',
    twelfthMarks: '78',
    cgpa: '8.5',
    certificates: ['Python', 'AI & ML']
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    contact: '9876543210',
    preQualification: "Master's Degree",
    tenthMarks: '92',
    twelfthMarks: '88',
    cgpa: '9.2',
    certificates: ['Java', 'Python']
  }
];

const CollegeDashboard = () => {
  const theme = useTheme();
  const [students, setStudents] = useState([]);
   const [loading, setLoading] = useState(false);
      const [error, setError] = useState("");
  console.log("Students......", students)

  // useEffect(() => {
  //   setStudents(mockStudents);
  // }, []);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await API.get('/users');
      console.log("response.data", response.data)
      setStudents(response.data);
      setError('');
    } catch (err) {
      console.error('Error fetching students:', err);
      setError('Failed to load student data. Please try again later.');
    } finally {
      setLoading(false);
    }
  };
  const totalStudents = students.length;
  const averageCGPA = students.reduce((sum, student) => sum + parseFloat(student.cgpa), 0) / totalStudents;

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>


      {/* Student Records Table */}
      <Paper elevation={1} sx={{ 
        borderRadius: 2,
        border: `1px solid ${theme.palette.divider}`,
        backgroundColor: theme.palette.background.paper
      }}>
        <Box sx={{ 
          p: 2, 
          backgroundColor: theme.palette.grey[50],
          borderBottom: `1px solid ${theme.palette.divider}`
        }}>
          <Typography variant="h6" sx={{ fontWeight: 600, color: 'primary.main' }}>
            Student Records
          </Typography>
        </Box>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ 
                backgroundColor: theme.palette.grey[50],
                '& th': {
                  fontWeight: 600,
                  color: 'text.primary',
                  borderBottom: `2px solid ${theme.palette.divider}`
                }
              }}>
                <TableCell>Student</TableCell>
                <TableCell>Contact</TableCell>
                <TableCell>Education</TableCell>
                <TableCell>Performance</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {students.map((student) => (
                <TableRow 
                  key={student._id
}
                  sx={{ 
                    '&:hover': {
                      backgroundColor: theme.palette.action.hover
                    }
                  }}
                >
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Avatar sx={{ 
                        bgcolor: 'primary.main',
                        width: 36,
                        height: 36,
                        fontSize: '0.9rem'
                      }}>
                        {student.fullName.charAt(0).toUpperCase()}
                      </Avatar>
                      <Box>
                        <Typography variant="subtitle2" fontWeight={600}>
                          {student.fullName}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          ID: {student._id
}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  
                  <TableCell>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <Email sx={{ fontSize: 16, color: 'text.secondary' }} />
                        <Typography variant="body2">{student.email}</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <Phone sx={{ fontSize: 16, color: 'text.secondary' }} />
                        <Typography variant="body2">{student.contactNumber}</Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <School sx={{ fontSize: 16, color: 'text.secondary' }} />
                      <Typography variant="body2">{student.preQualification}</Typography>
                    </Box>
                  </TableCell>
                  
                  <TableCell>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                      <Chip 
                        label={`CGPA: ${student.cgpa}`}
                        color={student.cgpa >= 9 ? 'success' : 'primary'}
                        size="small"
                        variant="outlined"
                        sx={{ fontSize: '0.75rem' }}
                      />
                      <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                        {/* {student.certifications.map((cert, index) => (
                          <Chip
                            key={index}
                            label={cert}
                            size="small"
                            color="default"
                            variant="filled"
                            sx={{ fontSize: '0.7rem' }}
                          />
                        ))} */

                        }
                        {student.certifications
                        }
                      </Box>
                    </Box>
                  </TableCell>
                  
                  <TableCell align="center">
                    <Button 
                      component={Link}
                      to={`/college/${student._id}`}
                      variant="outlined"
                      size="small"
                      startIcon={<Visibility />}
                      sx={{
                        borderRadius: 1,
                        textTransform: 'none',
                        fontSize: '0.875rem',
                        minWidth: 100
                      }}
                    >
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Empty State */}
      {students.length === 0 && (
        <Box sx={{ 
          textAlign: 'center', 
          py: 6,
          color: 'text.secondary'
        }}>
          <Typography variant="h6" gutterBottom>
            No students found
          </Typography>
          <Typography variant="body2">
            There are no student records available.
          </Typography>
        </Box>
      )}
    </Container>
  );
};

export default CollegeDashboard;