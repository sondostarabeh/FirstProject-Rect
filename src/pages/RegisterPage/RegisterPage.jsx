import { useEffect, useState } from 'react';
import styles from './RegisterPage.module.css';
import { useParams } from 'react-router-dom';
import { addRegistration } from '../../api/registrationapi';

const RegistrationPage = () => {
  const { classId } = useParams(); // מזהה החוג מה-URL
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) {
      window.location.href = '/login';
      return;
    }

    fetch('http://localhost:5000/api/users/me', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(res => {
        if (!res.ok) throw new Error('Unauthorized');
        return res.json();
      })
      .then(data => setUserData(data))
      .catch(err => {
        console.error('שגיאה בשליפת נתוני משתמש:', err);
        window.location.href = '/login';
      });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const registration = {
      userId: userData._id,
      classId: classId,
      fullName: `${userData.firstName} ${userData.lastName}`,
      email: userData.email,
      phone: userData.phone,
    };

    try {
      const response = await addRegistration(registration);

      if (response.ok) {
        alert('נרשמת בהצלחה!');
      } else {
        alert('הייתה שגיאה ברישום');
      }
    } catch (error) {
      console.error('שגיאה בשליחת הרישום:', error);
      alert('אירעה שגיאה ברישום, נסה שוב מאוחר יותר.');
    }
  };

  if (!userData) return <p className={styles.loading}>טוען...</p>;

  return (
    <div className={styles.container} dir="rtl">
      <form className={styles.form} onSubmit={handleSubmit}>
        <h2 className={styles.title}>רישום לחוג</h2>
        <div className={styles.info}>
          <label>שם מלא:</label>
          <p>{userData.firstName} {userData.lastName}</p>

          <label>אימייל:</label>
          <p>{userData.email}</p>

          <label>טלפון:</label>
          <p>{userData.phone || 'לא סופק'}</p>
        </div>
        <button type="submit" className={styles.button}>אישור רישום</button>
      </form>
    </div>
  );
};

export default RegistrationPage;
