// AdminPage.jsx
import React, { useState } from 'react';
import styles from './adminpage.module.css';
import UserManagement from '../UserManagement/UserManagement';
import ClassManagement from '../ClassManagement/ClassManagement';
import Dashboard from '../Dashboard/Dashboard';

const AdminPage = () => {
  const [view, setView] = useState('dashboard');

  return (
    <div className={styles.container}>
      <aside className={styles.sidebar}>
        <h2 style={{ color: 'white', textAlign: 'center' }}>ממשק ניהול</h2>
        <button onClick={() => setView('dashboard')}>לוח בקרה</button>
        <button onClick={() => setView('users')}>ניהול משתמשים</button>
        <button onClick={() => setView('classes')}>ניהול חוגים</button>
      </aside>

      <main className={styles.main}>
        {view === 'dashboard' && <Dashboard />}
        {view === 'users' && <UserManagement />}
        {view === 'classes' && <ClassManagement />}
      </main>
    </div>
  );
};

export default AdminPage;
