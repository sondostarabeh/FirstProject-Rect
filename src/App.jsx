import React, { useState } from "react";
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import HomePage from "./pages/HomePage/HomePage";
import ClassesPage from "./pages/ClassesPage/ClassesPage";
import Header from "./components/Header/Header";
import ClassSearch from "./components/ClassSearch/ClassSearch";
import LoginPage from '../src/user/LoginPage/LoginPage'; // ודאי שיש לך קובץ כזה
import { UserProvider } from '../src/user/UserContext'
import ClassDetailsPage from "./pages/ClassDetailsPage/ClassDetailsPage";
import RegisterPage from "./pages/RegisterPage/RegisterPage";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import UserPage from "./user/UserPage/UserPage";
import AdminPage from "./admin/AdminPage/AdminPage";
import UserRegister from "./pages/UserRegister/UserRegister"

const App = () => {
  const [location, setLocation] = useState('');
  const [age, setAge] = useState('');
  const [filteredClasses, setFilteredClasses] = useState([]);

  return (
    <UserProvider>
    <Router>
      <Header
        setFilteredClasses={setFilteredClasses}
        setLocation={setLocation}
        setAge={setAge}
      />

      {/* תצוגת חיפוש חוגים בדף מסוים בלבד */}
      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route
          path="/classespage"
          element={
            <>
              <ClassSearch
                location={location}
                setLocation={setLocation}
                age={age}
                setAge={setAge}
                filteredClasses={filteredClasses}
                setFilteredClasses={setFilteredClasses}
              />
              <ClassesPage />
            </>
          }
        />

        <Route path="/login" element={<LoginPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/user" element={<UserPage/>} />
        <Route path="/classes/:id" element={<ClassDetailsPage />} />
        <Route path="/classes/search/:id" element={<ClassSearch />} />
        <Route path="/register/:classId" element={<RegisterPage />} />
        <Route path="/register" element={<UserRegister />} />
      </Routes>
    </Router>
    <ToastContainer position="top-center" autoClose={3000} />
    </UserProvider>
  );
};

export default App;
