import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import Layout from './components/layout/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './views/Home';
import About from './views/About';
import Contact from './views/Contact';
import Login from './views/auth/Login';
import Register from './views/auth/Register';
import Explore from './views/Explore';
import Terms from './views/legal/Terms';
import Privacy from './views/legal/Privacy';
import Cookies from './views/legal/Cookies';

function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="contact" element={<Contact />} />
              <Route path="login" element={<Login />} />
              <Route path="register" element={<Register />} />
              <Route path="terms" element={<Terms />} />
              <Route path="privacy" element={<Privacy />} />
              <Route path="cookies" element={<Cookies />} />
              
              {/* Protected Routes */}
              <Route path="explore" element={
                <ProtectedRoute>
                  <Explore />
                </ProtectedRoute>
              } />
            </Route>
          </Routes>
        </Router>
      </LanguageProvider>
    </AuthProvider>
  );
}

export default App;