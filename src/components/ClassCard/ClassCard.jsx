import React from 'react';
import styles from './ClassCard.module.css';
import { Link } from 'react-router-dom';
export default function ClassCard({ classData }) {
  return (
    <div className={styles.card}>
      <img src={classData.image} alt={classData.title} className={styles.image} />
      <h3 className={styles.title}>{classData.title}</h3>
      <p className={styles.description}>{classData.description}</p>
      <Link to={`/classes/search/${classData._id}`}>
  <button className={styles.button}>לפרטים</button>
</Link>

    </div>
  );
}
