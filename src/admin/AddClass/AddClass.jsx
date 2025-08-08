import React, { useState } from 'react';
import { useUser } from '../../user/UserContext'; // ודאי שהנתיב נכון
import styles from '../AddClass/AddClass.module.css'

const AddClass = () => {
  const { classesList, setClassesList } = useUser();

  const [title, setTitle] = useState('');
  const [place, setPlace] = useState('');
  const [fromAge, setFromAge] = useState('');
  const [toAge, setToAge] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !place || !fromAge || !toAge || !description || !image) {
      alert('יש למלא את כל השדות');
      return;
    }

    const newClass = {
      id: Date.now(),
      title,
      place,
      from_age: Number(fromAge),
      to_age: Number(toAge),
      description,
      image,
    };

    setClassesList([...classesList, newClass]);

    // איפוס הטופס
    setTitle('');
    setPlace('');
    setFromAge('');
    setToAge('');
    setDescription('');
    setImage('');
    alert('החוג נוסף בהצלחה!');
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <input
        className={styles.input}
        type="text"
        placeholder="שם החוג"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        className={styles.input}
        type="text"
        placeholder="מיקום"
        value={place}
        onChange={(e) => setPlace(e.target.value)}
      />
      <div className={styles.row}>
        <input
          className={styles.input}
          type="number"
          placeholder="גיל מ־"
          value={fromAge}
          onChange={(e) => setFromAge(e.target.value)}
        />
        <input
          className={styles.input}
          type="number"
          placeholder="עד גיל"
          value={toAge}
          onChange={(e) => setToAge(e.target.value)}
        />
      </div>
      <textarea
        className={styles.textarea}
        placeholder="תיאור קצר"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        className={styles.input}
        type="text"
        placeholder="קישור לתמונה (URL)"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />
      <button type="submit" className={styles.button}>
        הוסף חוג
      </button>
    </form>
  );
};

export default AddClass;
