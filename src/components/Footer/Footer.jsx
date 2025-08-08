import React from "react";
import styles from "./Footer.module.css";
import profile from '../../images/profile.jpg'; // הנתיב לפי מיקום הקובץ שלך
const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.columns}>
        {/* עמודה 1 – מותג */}
        <div className={styles.column}>
          <img src={profile} alt="לוגו מכון מעגלים" className={styles.logo} />
          <h3 className={styles.title}>מכון מעגלים</h3>
          <p className={styles.subtitle}>חוגים | העשרה | חוויה</p>
        </div>

        {/* עמודה 2 – יצירת קשר */}
        <div className={styles.column}>
          <h4>צור קשר</h4>
          <p>📧 sondotarabeih@gmail.com</p>
          <p>📞 052-4474640</p>
          <p>
            📍{" "}
            <a
              href="https://waze.com/ul"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              ניווט ב־Waze
            </a>
          </p>
        </div>

        {/* עמודה 3 – רשתות חברתיות */}
        <div className={styles.column}>
          <h4>עקבו אחרינו</h4>
          <p>
            📘 <a href="#" className={styles.link}>פייסבוק</a>
          </p>
          <p>
            📸 <a href="#" className={styles.link}>אינסטגרם</a>
          </p>
          <p>
            ▶️ <a href="#" className={styles.link}>יוטיוב</a>
          </p>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>© כל הזכויות שמורות למכון מעגלים {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
};

export default Footer;
