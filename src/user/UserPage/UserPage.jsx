import React, { useEffect, useState } from 'react';
import { useUser } from '../UserContext';
import {
  fetchUserRegistrations,
  cancelUserRegistration,
  addRegistration
} from '../../api/registrationapi';
import { updateUser } from '../../api/userapi';
import { fetchAllClasses } from '../../api/classapi';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function UserPage() {
  const { user, setUser } = useUser();
  const [registrations, setRegistrations] = useState([]);
  const [classes, setClasses] = useState([]);
  const [selectedClassId, setSelectedClassId] = useState('');
  const [formData, setFormData] = useState({
    phone: user?.phone || '',
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    username:user?.username||'',
    password : user?.password || ''
  });

  // שליפת ההרשמות של המשתמש
  useEffect(() => {
    if (user?._id) {
      fetchUserRegistrations(user._id)
        .then(setRegistrations)
        .catch(err => console.error('שגיאה בשליפת הרשמות:', err));
    }
  }, [user]);

  // שליפת כל החוגים
  useEffect(() => {
    fetchAllClasses()
      .then(setClasses)
      .catch(err => console.error('שגיאה בטעינת חוגים:', err));
  }, []);

  const handleRegister = async () => {
    if (!selectedClassId) return toast.error('אנא בחר חוג');
    const selectedClass = classes.find(cls => cls._id === selectedClassId);

    const registration = {
      userId: user._id,
      classId: selectedClassId,
      classtitle: selectedClass.title,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: user.phone,
    };

    try {
      console.log(registration)

      await addRegistration(registration);
      toast.success('נרשמת בהצלחה לחוג!');
      const updatedRegs = await fetchUserRegistrations(user._id);
      setRegistrations(updatedRegs);
    } catch (err) {
      toast.error(err.message || 'שגיאה בהרשמה לחוג');
    }
  };

  const handleCancelRegistration = async (regId) => {
    try {
      await cancelUserRegistration(regId);
      toast.success('ההרשמה בוטלה בהצלחה');
      setRegistrations(prev => prev.filter(r => r._id !== regId));
    } catch (err) {
      toast.error('שגיאה במחיקת רישום: ' + err.message);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const updated = await updateUser(user._id, formData);
      setUser(updated);
      localStorage.setItem('user', JSON.stringify(updated));
      toast.success('הפרטים עודכנו בהצלחה');
    } catch (err) {
      toast.error(err.message || 'שגיאה בעדכון');
    }
  };
  

  return (
    <div dir="rtl">
      <ToastContainer position="top-center" />
      <h2>שלום {user?.firstName}</h2>

      <h3>החוגים שלך:</h3>
      <ul>
        {registrations.map((reg) => (
          <li key={reg._id}>
            {reg.classId?.title || 'ללא שם'} - 
            <button onClick={() => handleCancelRegistration(reg._id)}>
              בטל רישום
            </button>
          </li>
        ))}
      </ul>

      <h3>הרשמה לחוג חדש:</h3>
      <select
        value={selectedClassId}
        onChange={e => setSelectedClassId(e.target.value)}
      >
        <option value="">בחר חוג</option>
        {classes.map(cls => (
          <option key={cls._id} value={cls._id}>
            {cls.title}
          </option>
        ))}
      </select>
      <br />
      <button onClick={handleRegister} disabled={!selectedClassId}>
        הירשם לחוג
      </button>

      <h3>עדכון פרטים אישיים:</h3>
      <form onSubmit={handleUpdate}>
      <label>שם משתמש
          <input value={formData.username} onChange={e => setFormData({...formData, username: e.target.value})} />
        </label><br />
        <label>שם פרטי:
          <input value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} />
        </label><br />
        <label>שם משפחה:
          <input value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} />
        </label><br />
        <label>טלפון:
          <input value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
        </label><br />
        <label>אימייל:
          <input value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
        </label><br />
       
        <button type="submit">שמור שינויים</button>
      </form>
    </div>
  );
}
