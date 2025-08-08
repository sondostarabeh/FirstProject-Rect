// src/pages/ClassDetailsPage/ClassDetailsPage.jsx
import React ,{useState,useEffect} from 'react';
import { useParams } from 'react-router-dom';
import styles from './ClassDetailsPage.module.css';
import { fetchAllClasses } from '../../api/classapi';
export default function ClassDetailsPage() {
  const { id } = useParams();
  const [classes, setClasses] = useState([]);
    useEffect(() => {
      fetchAllClasses()
        .then(data => setClasses(data))
        .catch(err => console.error(err));
    }, []);
  const classItem = classes.find((cls) => cls._id === parseInt(id));

  if (!classItem) return <p>חוג לא נמצא</p>;

 

  return (
    <div className={styles.detailsContainer} dir='rtl'>
      <h2>{classItem.title}</h2>
      <div className={styles.detailsTable}>
        <div>תיאור:</div>
        <div>{classItem.description}</div>
        <div>מקום:</div>
        <div>{classItem.place}</div>
        <div>גילאים:</div>
        <div>{classItem.from_age} - {classItem.to_age}</div>
        <div>מחיר</div>
        <div>{classItem.price}</div>
      </div>
    
     
    </div>
  );
}
