import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchUserById } from '../../src/api/userapi'; // ודאי שהנתיב נכון

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [classesList, setClassesList] = useState([]); // רשימה ריקה כברירת מחדל
  const [user, setUser] = useState(null);

  // התחברות ושמירת ID בלבד
  const login = (userData) => {
    console.log('📥 login called with:', userData);
    setUser(userData);
    setIsAdmin(userData.isAdmin || false);
    localStorage.setItem('userId', userData._id);
  };
  

  // התנתקות
  const logout = () => {
    localStorage.removeItem('userId');
    localStorage.removeItem('token');
    setUser(null);
    setIsAdmin(false);
  };

  // טעינה ראשונית – שליפת משתמש מהשרת לפי ID
  useEffect(() => {
    const storedUserId = localStorage.getItem('userId');
    if (storedUserId) {
      fetchUserById(storedUserId)
        .then((userFromServer) => {
          setUser(userFromServer);
          setIsAdmin(storedUserId.isAdmin === true); 
        })
        .catch((err) => {
          console.error('שגיאה בשליפת משתמש מהשרת:', err);
          logout();
        });
    } else {
      logout();
    }
  }, []);

  return (
    <UserContext.Provider
      value={{
        isAdmin,
        setIsAdmin,
        classesList,
        setClassesList,
        user,
        setUser,
        login,
        logout,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
