import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchClassById } from '../../api/classapi';

export default function ClassDetails() {
  const { id } = useParams();
  const [classData, setClassData] = useState(null);
  const [locationMessage, setLocationMessage] = useState('');
  const navigate = useNavigate();

  // שליפת המשתמש מ-localStorage
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    if (!id) return;

    const getClass = async () => {
      try {
        const data = await fetchClassById(id);
        setClassData(data);

        const place = data.place?.toLowerCase().trim();
        if (place === 'סחנין' || place === 'sakhnin') {
          setLocationMessage('📍 החוג מתקיים בסחנין');
        } else if (place === 'כפר כנא' || place === 'kfar kanna') {
          setLocationMessage('📍 החוג מתקיים בכפר כנא');
        } else {
          setLocationMessage('📍 מיקום אחר');
        }
      } catch (err) {
        console.error('שגיאה בשליפת החוג:', err.message);
        // לא מוצגת שגיאה למשתמש
      }
    };

    getClass();
  }, [id]);

  const handlenavigate = () => {
    navigate('/classespage');
    window.location.reload(); // לא תמיד נדרש – אפשר להוריד אם לא חייבים לרענן את כל הדף
  };

  const handleRegisterClick = () => {
    if (user) {
      navigate(`/register/${classData._id}`);
    } else {
      navigate(`/login?redirect=/register/${classData._id}`);
    }
  };

  return (
    <div style={{ padding: '2rem', direction: 'rtl' }}>
      {classData && (
        <div>
          <p><strong>שם החוג:</strong> {classData.title}</p>
          <p><strong>תיאור:</strong> {classData.description}</p>
          <p><strong>מיקום:</strong> {classData.place}</p>
          <p><strong>גילאים:</strong> {classData.from_age} - {classData.to_age}</p>
          <p><strong>מחיר:</strong> {classData.price} ש"ח</p>
          {classData.image && (
            <img
              src={classData.image}
              alt={classData.title}
              style={{ width: '200px', marginTop: '1rem' }}
            />
          )}
          <p style={{ marginTop: '1rem', fontWeight: 'bold', color: 'green' }}>
            {locationMessage}
          </p>
          <button onClick={handleRegisterClick}>להרשמה</button>
          <button onClick={handlenavigate}>חזרה לכל החוגים</button>
        </div>
      )}
    </div>
  );
}
