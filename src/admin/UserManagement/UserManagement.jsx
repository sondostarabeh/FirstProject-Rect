import React, { useEffect, useState } from 'react';
import {
  fetchAllUsers,
  deleteUser,
  updateUser,
  addNewUser,
} from '../../api/userapi';
import { checkEmailExists,checkUsernameExists } from '../../api/userapi';
import styles from '../UserManagement/UserManagement.module.css';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [emailError, setEmailError] = useState('');
  const [userError, setUserError] = useState('');

  const [isAdding, setIsAdding] = useState(false);
  const [editForm, setEditForm] = useState({
    username: '',
    firstName: '',
    lastName: '',
    password: '',
    phone: '',
    email: ''
  });

  const [newUserForm, setNewUserForm] = useState({
    username: '',
    firstName: '',
    lastName: '',
    password: '',
    phone: '',
    email: ''
  });

  const loadUsers = () => {
    fetchAllUsers()
      .then(data => {
        setUsers(data);
        setError('');
      })
      .catch(err => setError(err.message));
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteUser(id);
      loadUsers();
    } catch (err) {
      setError(err.message);
    }
  };

  const startEditing = (user) => {
    setEditingId(user._id);
    setEditForm({
      username: user.username || '',
      firstName: user.firstName || '',
      lastName: user.lastName || '',
      password: user.password || '',
      phone: user.phone || '',
      email: user.email || ''
    });
    setEmailError('');
    setUserError('');
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditForm({
      username: '',
      firstName: '',
      lastName: '',
      password: '',
      phone: '',
      email: ''
    });
    setEmailError('');
    setError('');
  };

  const handleInputChange = (e, isNew = false) => {
    const { name, value } = e.target;
    if (isNew) {
      setNewUserForm(prev => ({ ...prev, [name]: value }));
    } else {
      setEditForm(prev => ({ ...prev, [name]: value }));
    }
  };

  const saveEdit = async () => {
    try {
      // לא בודקים אימייל בקונטרוליר לפי בקשתך, אז מחזיקים את הפונקציה פשוטה
      await updateUser(editingId, editForm);
      cancelEditing();
      loadUsers();
    } catch (err) {
      setError(err.message || "שגיאה בעדכון המשתמש");
    }
  };

  const addUser = async () => {
    try {
      setError('');
      setEmailError('');
      setUserError('');
  
      const emailExists = await checkEmailExists(newUserForm.email);
      const usernameExists = await checkUsernameExists(newUserForm.username);
  
      if (emailExists) {
        setEmailError('האימייל כבר קיים במערכת');
        toast.error('האימייל כבר קיים במערכת');
        return;
      }
  
      if (usernameExists) {
        setUserError('שם המשתמש כבר קיים במערכת');
        toast.error('שם המשתמש כבר קיים במערכת');
        return;
      }
  
      await addNewUser(newUserForm);
  
      toast.success('✅ המשתמש נוסף בהצלחה');
  
      setNewUserForm({
        username: '',
        firstName: '',
        lastName: '',
        password: '',
        phone: '',
        email: ''
      });
      setIsAdding(false);
      loadUsers();
  
    } catch (err) {
      const serverMessage = err?.data?.message || err.message || 'שגיאה כללית';
  
      if (Array.isArray(err?.data?.errors)) {
        toast.error(err.data.errors.join(', '));
        setError(err.data.errors.join(', '));
      } else {
        toast.error(serverMessage);
        setError(serverMessage);
      }
    }
  };
  
  
  return (
    <div className={styles.container}>
      <button className={styles.editBtn} onClick={() => setIsAdding(!isAdding)}>
        {isAdding ? 'בטל הוספה' : 'הוספת משתמש'}
      </button>
      {isAdding && (
        <div className={styles.card}>
          <div className={styles.formRow}>
            <input
              name="username"
              value={newUserForm.username}
              onChange={(e) => handleInputChange(e, true)}
              placeholder="שם משתמש"
              className={styles.input}
            />
          </div>
          {userError && <p className={styles.error}>{userError}</p>}

          <div className={styles.formRow}>
            <input
              name="firstName"
              value={newUserForm.firstName}
              onChange={(e) => handleInputChange(e, true)}
              placeholder="שם פרטי"
              className={styles.input}
            />
          </div>

          <div className={styles.formRow}>
            <input
              name="lastName"
              value={newUserForm.lastName}
              onChange={(e) => handleInputChange(e, true)}
              placeholder="שם משפחה"
              className={styles.input}
            />
          </div>

          <div className={styles.formRow}>
            <input
              name="password"
              value={newUserForm.password}
              type="password"
              onChange={(e) => handleInputChange(e, true)}
              placeholder="סיסמה"
              className={styles.input}
            />
          </div>

          <div className={styles.formRow}>
            <input
              name="phone"
              value={newUserForm.phone}
              onChange={(e) => handleInputChange(e, true)}
              placeholder="טלפון"
              className={styles.input}
            />
          </div>

          <div className={styles.formRow}>
            <input
              name="email"
              value={newUserForm.email}
              onChange={(e) => handleInputChange(e, true)}
              placeholder="אימייל"
              className={styles.input}
            />
          </div>
          {emailError && (
            <p className={styles.error}>
              {emailError}
              {emailError === 'האיימל כבר קיים במערכת, נא התחחבר' && (
                <>
                  {' '}
                  <Link to="/login" className={styles.link}>התחבר כאן</Link>
                </>
              )}
            </p>
          )}

          <div className={styles.formRow}>
            <button className={styles.saveBtn} onClick={addUser}>
              שמור משתמש חדש
            </button>
          </div>
        </div>
      )}

      <h2 className={styles.title}>רשימת משתמשים</h2>
      {error && <p className={styles.error}>{error}</p>}

      <div className={styles.cardList}>
        {users.map(user => (
          <div className={styles.card} key={user._id}>
            {editingId === user._id ? (
              <>
                <input name="username" value={editForm.username} onChange={handleInputChange} placeholder="שם משתמש" className={styles.input} />
                <input name="firstName" value={editForm.firstName} onChange={handleInputChange} placeholder="שם פרטי" className={styles.input} />
                <input name="lastName" value={editForm.lastName} onChange={handleInputChange} placeholder="שם משפחה" className={styles.input} />
                <input name="password" value={editForm.password} type="password" onChange={handleInputChange} placeholder="סיסמה" className={styles.input} />
                <input name="phone" value={editForm.phone} onChange={handleInputChange} placeholder="טלפון" className={styles.input} />
                <input name="email" value={editForm.email} onChange={handleInputChange} placeholder="אימייל" className={styles.input} />
                {emailError && <p className={styles.error}>{emailError}</p>}
                <div className={styles.editButtons}>
                  <button className={styles.saveBtn} onClick={saveEdit}>שמור</button>
                  <button className={styles.cancelBtn} onClick={cancelEditing}>בטל</button>
                </div>
              </>
            ) : (
              <>
                <div>
                  <p className={styles.name}><strong>שם משתמש:</strong> {user.username}</p>
                  <p className={styles.name}><strong>שם פרטי:</strong> {user.firstName}</p>
                  <p className={styles.name}><strong>שם משפחה:</strong> {user.lastName}</p>
                  <p className={styles.name}><strong>טלפון:</strong> {user.phone}</p>
                  <p className={styles.email}><strong>אימייל:</strong> {user.email}</p>
                </div>
                <div className={styles.actionButtons}>
                  <button className={styles.editBtn} onClick={() => startEditing(user)}>ערוך</button>
                  <button className={styles.deleteBtn} onClick={() => handleDelete(user._id)}>מחק</button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserList;