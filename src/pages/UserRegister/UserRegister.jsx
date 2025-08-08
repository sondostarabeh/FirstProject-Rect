import { useState, useRef } from 'react';
import styles from './UserRegister.module.css';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import {
  checkEmailExists,
  checkUsernameExists,
  addNewUser,
} from '../../api/userapi';

function RegisterPage() {
  const [formData, setFormData] = useState({
    username: '',
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    phone: '',
  });

  const [emailExists, setEmailExists] = useState(false);
  const [userExists, setUserExists] = useState(false);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});

  const emailTimeout = useRef(null);
  const usernameTimeout = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: '' }));

    if (name === 'email') {
      clearTimeout(emailTimeout.current);
      emailTimeout.current = setTimeout(() => {
        checkEmail(value);
      }, 500);
    } else if (name === 'username') {
      clearTimeout(usernameTimeout.current);
      usernameTimeout.current = setTimeout(() => {
        checkUsername(value);
      }, 500);
    }
  };

  const checkEmail = async (email) => {
    if (!email) return;
    try {
      const exists = await checkEmailExists(email);
      setEmailExists(exists);
    } catch (err) {
      console.error('שגיאה בבדיקת מייל', err);
    }
  };

  const checkUsername = async (username) => {
    if (!username) return;
    try {
      const exists = await checkUsernameExists(username);
      setUserExists(exists);
    } catch (err) {
      console.error('שגיאה בבדיקת שם משתמש', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setFieldErrors({});
    setMessage('');

    if (emailExists) {
      setMessage('המייל הזה כבר קיים. אנא התחבר');
      toast.error('🛑 המייל הזה כבר קיים. אנא התחבר');
      return;
    }

    if (userExists) {
      setMessage('שם המשתמש כבר קיים במערכת');
      toast.error('🛑 שם המשתמש כבר קיים במערכת');
      return;
    }

    setLoading(true);
    try {
      await addNewUser(formData);

      toast.success('🎉 נרשמת בהצלחה!');
      setMessage('נרשמת בהצלחה!');

      setFormData({
        username: '',
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        phone: '',
      });

      setEmailExists(false);
      setUserExists(false);
    } catch (err) {
      console.error('שגיאה ברישום:', err);

      if (err.response && err.response.status === 400 && err.response.data?.errors) {
        const errors = err.response.data.errors;
        const formatted = {};
        for (let key in errors) {
          formatted[key] = errors[key].message;
        }
        setFieldErrors(formatted);
        toast.error('🛑 יש שגיאות בטופס. בדקי את השדות');
        setMessage('יש שגיאות בטופס. תקני ונסי שוב.');
      } else {
        const serverMsg = err.response?.data?.message || err.message || 'שגיאה כללית';
        toast.error('🚫 שגיאה ברישום: ' + serverMsg);
        setMessage('שגיאה ברישום: ' + serverMsg);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <h2 className={styles.title}>רישום לאתר</h2>

        <input
          name="username"
          placeholder="שם משתמש"
          value={formData.username}
          onChange={handleChange}
          required
        />
        {userExists && <p className={styles.warning}>שם המשתמש כבר קיים. בחרי אחר</p>}
        {fieldErrors.username && <p className={styles.warning}>{fieldErrors.username}</p>}

        <input
          name="firstName"
          placeholder="שם פרטי"
          value={formData.firstName}
          onChange={handleChange}
          required
        />
        {fieldErrors.firstName && <p className={styles.warning}>{fieldErrors.firstName}</p>}

        <input
          name="lastName"
          placeholder="שם משפחה"
          value={formData.lastName}
          onChange={handleChange}
          required
        />
        {fieldErrors.lastName && <p className={styles.warning}>{fieldErrors.lastName}</p>}

        <input
          name="email"
          type="email"
          placeholder="אימייל"
          value={formData.email}
          onChange={handleChange}
          required
        />
        {emailExists && (
          <p className={styles.warning}>
            המייל הזה כבר רשום. <Link to="/login">התחברי כאן</Link>
          </p>
        )}
        {fieldErrors.email && <p className={styles.warning}>{fieldErrors.email}</p>}

        <input
          name="password"
          type="password"
          placeholder="סיסמה"
          value={formData.password}
          onChange={handleChange}
          required
        />
        {fieldErrors.password && <p className={styles.warning}>{fieldErrors.password}</p>}

        <input
          name="phone"
          type="tel"
          placeholder="מספר טלפון"
          value={formData.phone}
          onChange={handleChange}
          required
        />
        {fieldErrors.phone && <p className={styles.warning}>{fieldErrors.phone}</p>}

        <button type="submit" disabled={emailExists || userExists || loading}>
          {loading ? 'נרשם...' : 'הרשמה'}
        </button>

        {message && (
          <p
            className={
              message.includes('שגיאה') || message.includes('קיים') || message.includes('שגיאות')
                ? styles.warning
                : styles.message
            }
          >
            {message}
          </p>
        )}
      </form>
    </div>
  );
}

export default RegisterPage;
