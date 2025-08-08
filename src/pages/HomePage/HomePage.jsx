import React from 'react';
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import styles from './HomePage.module.css';
import profile from '../../images/profile.jpg';
import { useNavigate } from 'react-router-dom';
import news from '../../components/data/Newdata';
import NewsCard from '../../components/NewsCard/NewsCard';

const activities = [
  { emoji: "🎨", name: "אומנות ויצירה" },
  { emoji: "🕺", name: "ריקוד" },
  { emoji: "🎸", name: "מוזיקה" },
  { emoji: "♟", name: "שחמט" },
  { emoji: "💻", name: "תכנות" },
  { emoji: "🍳", name: "בישול" },
  { emoji: "🧘", name: "יוגה" },
  { emoji: "✨", name: "ועוד!" },
];

const HomePage = () => {
  const navigate = useNavigate();

  const handleActivityClick = (activityName) => {
    alert(`נבחר החוג: ${activityName}`);
  };

  const goToClasses = () => {
    navigate('/classesPage');
  };

  return (
    <div className={styles.homeContainer}>
      <Header />
      <section className={styles.home}>
        <h1 className={styles.title}>ברוכים הבאים למכון מעגלים!</h1>

        {/* תמונה אישית */}
        <img
          src={profile}
          alt="תמונה של מנהלת המכון"
          className={styles.profileImage}
        />

        <p className={styles.subtitle}>
          חוגים לכל הגילאים – ילדים, נוער ומבוגרים
        </p>

        <p className={styles.description}>
          מחפשים פעילות מעשירה, מהנה ומפתחת? אצלנו תמצאו מגוון רחב של חוגים מקצועיים לכל גיל ולכל תחום עניין:
        </p>

        <button className={styles.button} onClick={goToClasses}>
          לצפייה בכל החוגים
        </button>

        <div className={styles.activities}>
          {activities.map((activity, index) => (
            <button
              key={index}
              className={styles.activityButton}
              onClick={() => handleActivityClick(activity.name)}
            >
              {activity.emoji} {activity.name}
            </button>
          ))}
        </div>

        <ul className={styles.features}>
          <li>🌟 צוות מקצועי ומנוסה</li>
          <li>🌟 קבוצות קטנות ואווירה משפחתית</li>
          <li>🌟 שיעור ניסיון חינם!</li>
        </ul>

        <p className={styles.callToAction}>
          הצטרפו עכשיו והתחילו לגלות עולמות חדשים!
        </p>

        {/* סלוגנים */}
        <div className={styles.slogans}>
          <h3 className={styles.slogansTitle}>סלוגנים למכון מעגלים</h3>
          <ul className={styles.slogansList}>
            <li><span className={styles.icon}>📚</span> פותחים מעגל של למידה והתפתחות</li>
            <li><span className={styles.icon}>🌍</span> חוגים שפותחים עולמות</li>
            <li><span className={styles.icon}>🎨</span> לומדים. יוצרים. מתחברים.</li>
            <li><span className={styles.icon}>🔄</span> מעגלים של עניין, גיל וגילוי</li>
            <li><span className={styles.icon}>💫</span> מהמעגל הראשון – עד הבלתי נשכח</li>
          </ul>
        </div>

        {/* חדשות ועדכונים */}
        <section className={styles.newsSection}>
          <h2 className={styles.newsTitle}>חדשות ועדכונים</h2>
          <div className={styles.newsGrid}>
            {news.map(item => (
              <NewsCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      </section>
      <Footer />
    </div>
  );
};

export default HomePage;
