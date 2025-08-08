import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUser } from '../../user/UserContext';
import styles from './Header.module.css';

function Header() {
  const { user, logout } = useUser();
  const navigate = useNavigate();

  const handleLoginClick = () => {
    navigate('/login');
  };

  const handleLogoutClick = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <Link to="/" className={styles.navLink}>דף הבית</Link>
        <Link to="/classesPage" className={styles.navLink}>חוגים</Link>
        {user && (
  <Link
    to={user.isAdmin ? "/admin" : "/user"}
    className={styles.navLink}
  >
    הפרופיל שלי
  </Link>
)}

        {user ? (
          <span
            onClick={handleLogoutClick}
            className={styles.navLink}
            style={{ cursor: 'pointer' }}
          >
            התנתקות
          </span>
        ) : (
          <>
            <span
              onClick={handleLoginClick}
              className={styles.navLink}
              style={{ cursor: 'pointer' }}
            >
              התחברות
            </span>
            <Link to="/register" className={styles.navLink}>הרשמה</Link>
          </>
        )}
      </nav>
    </header>
  );
}

export default Header
