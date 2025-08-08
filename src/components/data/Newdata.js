// src/data/newsData.js
import news1 from '../../images/news1.jpg'
import news1b from '../../images/news1b.jpeg'
import news1c from '../../images/news1c.jpg'
import news2 from '../../images/news2.jpeg'
import news2b from '../../images/news2b.png'
import news3 from '../../images/news3.webp'
import news3b from '../../images/news3b.jpeg'
import news4 from '../../images/news4.jpeg'
import news4b from '../../images/news4b.jpeg'
const news = [
    {
      id: 1,
      title: "טיול אביבי בצפון",
      summary: "החוגים יצאו לטיול בצפון – היה מרגש!",
      mainImage: news1,
      gallery: [
        news1,
        news1b,
        news1c,
      ],
      fullText: "החוגים יצאו לטיול אביבי באזור החרמון והבניאס. הילדים נהנו מטבע, מסלולים רטובים וארוחת פיקניק משותפת. היה פשוט בלתי נשכח!",
    },
   
{
    id: 2,
    title: "תחרות שחמט ארצית",
    summary: "גאווה! נציגת המכון זכתה במקום הראשון בתחרות אזורית.",
    mainImage:news2,
    gallery: [
      news2,
      news2b
    ],
    fullText: "תלמידי חוג השחמט השתתפו בתחרות ארצית וזכו להישגים מרשימים – ביניהם מקום ראשון לנציגת מכון מעגלים!",
  },
  {
    id: 3,
    title: "יצירה בצבעים טבעיים",
    summary: "סדנת ציור חווייתית עם צבעים מן הטבע.",
    mainImage: news3,
    gallery: [
      news3,
      news3b,
    ],
    fullText: "בסדנה המיוחדת יצרו הילדים ציורים מרהיבים מצבעים שהכינו בעצמם מעלים, פרחים וירקות.",
  },
  {
    id: 4,
    title: "שיעור יוגה בטבע",
    summary: "מפגש יוגה מרגיע בחוף הים.",
    mainImage: news4,
    gallery: [
      news4,
      news4b,
    ],
    fullText: "שיעור פתוח של חוג היוגה התקיים בחוף הים בהרכב מרגש במיוחד. המשתתפים תיארו חוויה של רוגע, נשימה וקירבה לטבע.",
  },

  ];
  
  export default news;
