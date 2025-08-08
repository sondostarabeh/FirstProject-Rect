import React, { useState } from 'react';
import styles from '../NewsCard/NewsCard.module.css'
import Newdata from '../data/Newdata'

const NewsCard = ({ item }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={styles.card}>
      <img src={item.mainImage} alt={item.title} className={styles.image} />
      <h3 className={styles.title}>{item.title}</h3>
      <p className={styles.summary}>{item.summary}</p>
      <button className={styles.toggleBtn} onClick={() => setExpanded(!expanded)}>
        {expanded ? 'סגור' : 'קרא עוד'}
      </button>

      {expanded && (
        <div className={styles.expandedContent}>
          <p>{item.fullText}</p>
          <div className={styles.gallery}>
            {item.gallery.map((img, i) => (
              <img key={i} src={img} alt={`gallery-${i}`} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default NewsCard;
