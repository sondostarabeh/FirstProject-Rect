import { useEffect, useState } from 'react';
import styles from './ClassManagement.module.css';
import { toast } from 'react-toastify';
import {
  deleteClass,
  fetchAllClasses,
  addClass,
  updateClass,
} from '../../api/classapi';

const ClassManagement = () => {
  const [classes, setClasses] = useState([]);
  const [error, setError] = useState('');
  const [editingClass, setEditingClass] = useState(null);

  const [newClassForm, setNewClassForm] = useState({
    title: '',
    description: '',
    image: '',
    place: '',
    from_age: '',
    to_age: '',
    price: '',
  });

  const loadClasses = () => {
    fetchAllClasses()
      .then(res => {
        setClasses(res);
        setError('');
      })
      .catch(err => setError(err.message));
  };

  useEffect(() => {
    loadClasses();
  }, []);

  const handleDelClass = async (id) => {
    try {
      await deleteClass(id);
      toast.success('החוג נמחק');
      loadClasses();
    } catch (err) {
      toast.error('שגיאה במחיקת חוג: ' + err.message);
    }
  };

  const addNewClass = async () => {
    try {
      await addClass(newClassForm);
      loadClasses();
      setNewClassForm({
        title: '',
        description: '',
        image: '',
        place: '',
        from_age: '',
        to_age: '',
        price: '',
      });
      toast.success('חוג נוסף בהצלחה');
    } catch (err) {
      setError('שגיאה בהוספת חוג: ' + err.message);
      toast.error('שגיאה בהוספת חוג: ' + err.message);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewClassForm(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditingClass(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleUpdateClass = async (id) => {
    try {
      await updateClass(id, editingClass);
      toast.success('החוג עודכן בהצלחה');
      setEditingClass(null);
      loadClasses();
    } catch (err) {
      toast.error('שגיאה בעדכון חוג: ' + err.message);
    }
  };

  return (
    <div className={styles.container}>
      <h2>ניהול חוגים</h2>

      <input name="title" placeholder="שם חוג" value={newClassForm.title} onChange={handleChange} className={styles.input} />
      <input name="description" placeholder="תיאור" value={newClassForm.description} onChange={handleChange} className={styles.input} />
      <input name="image" placeholder="קישור לתמונה" value={newClassForm.image} onChange={handleChange} className={styles.input} />
      <input name="place" placeholder="מקום" value={newClassForm.place} onChange={handleChange} className={styles.input} />
      <input name="from_age" placeholder="גיל התחלה" type="number" value={newClassForm.from_age} onChange={handleChange} className={styles.input} />
      <input name="to_age" placeholder="גיל סיום" type="number" value={newClassForm.to_age} onChange={handleChange} className={styles.input} />
      <input name="price" placeholder="מחיר" type="number" value={newClassForm.price} onChange={handleChange} className={styles.input} />
      <button onClick={addNewClass} className={styles.button}>הוסף חוג</button>

      <h2 className={styles.title}>רשימת חוגים</h2>
      {error && <div style={{ color: 'red', margin: '10px 0' }}>{error}</div>}

      <ul className={styles.classList}>
        {classes.map((c) => (
          <li key={c._id}>
            {editingClass?._id === c._id ? (
              <div>
                <input name="title" value={editingClass.title} onChange={handleEditChange} placeholder="שם החוג" /><br />
                <input name="description" value={editingClass.description} onChange={handleEditChange} placeholder="תיאור" /><br />
                <input name="image" value={editingClass.image} onChange={handleEditChange} placeholder="קישור לתמונה" /><br />
                <input name="place" value={editingClass.place} onChange={handleEditChange} placeholder="מקום" /><br />
                <input name="from_age" type="number" value={editingClass.from_age} onChange={handleEditChange} placeholder="גיל התחלה" /><br />
                <input name="to_age" type="number" value={editingClass.to_age} onChange={handleEditChange} placeholder="גיל סיום" /><br />
                <input name="price" value={editingClass.price} onChange={handleEditChange} placeholder="מחיר" /><br />
                <button onClick={() => handleUpdateClass(c._id)}>שמור</button>
                <button onClick={() => setEditingClass(null)}>בטל</button>
              </div>
            ) : (
              <div>
                <p><strong>שם החוג:</strong> {c.title}</p>
                <p><strong>תיאור:</strong> {c.description}</p>
                <p><strong>תמונה:</strong></p>
                <img src={c.image} alt={c.title} style={{ width: '120px', height: 'auto', borderRadius: '10px' }} />
                <p><strong>מקום:</strong> {c.place}</p>
                <p><strong>גיל:</strong> {c.from_age} - {c.to_age}</p>
                <p><strong>מחיר:</strong> {c.price} ₪</p>
                <button onClick={() => setEditingClass(c)}>ערוך</button>
                <button onClick={() => handleDelClass(c._id)}>מחק</button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ClassManagement;
