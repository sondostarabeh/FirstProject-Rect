import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../UserContext';
import { loginUser } from '../../api/userapi';
import styles from './LoginPage.module.css';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { login } = useUser();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const user = await loginUser(username, password);
      login(user);
      navigate(user.isAdmin ? '/admin' : '/user');
    } catch (err) {
      alert(err+'⚠️ שם משתמש או סיסמה שגויים');
    }
  };

  return (
    <div className={styles.pageWrapper}>
      <form className={styles.loginForm} onSubmit={handleLogin}>
        <h2 className={styles.title}>התחברות</h2>

        <label className={styles.label}>
          שם משתמש:
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className={styles.input}
          />
        </label>

        <label className={styles.label}>
          סיסמה:
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={styles.input}
          />
        </label>

        <button type="submit" className={styles.button}>
          התחבר
        </button>
      </form>
    </div>
  );
}
