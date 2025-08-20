import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Login from './components/Login.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import StudentHome from './pages/Student/Home.jsx';
import StudentContact from './pages/Student/Contact.jsx';
import StudentRegistration from './pages/Student/Registration.jsx';
import CollegeDashboard from './pages/College/Dashboard.jsx';
import StudentDetails from './pages/College/StudentDetails.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Login />} />
          <Route path="student">
            <Route index element={<ProtectedRoute><StudentHome /></ProtectedRoute>} />
            <Route path="contact" element={<ProtectedRoute><StudentContact /></ProtectedRoute>} />
            <Route path="registration" element={<ProtectedRoute><StudentRegistration /></ProtectedRoute>} />
          </Route>
          <Route path="college">
            <Route index element={<ProtectedRoute><CollegeDashboard /></ProtectedRoute>} />
            <Route path=":studentId" element={<ProtectedRoute><StudentDetails /></ProtectedRoute>} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;