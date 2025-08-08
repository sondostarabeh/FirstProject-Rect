const API_URL = 'http://localhost:5000/api/users'; // שימי כתובת מתאימה

// קבלת כל המשתמשים
export const fetchAllUsers = async () => {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error('Failed to fetch users');
  return res.json();
};
// קבלת משתמש לפי ID
export const fetchUserById = async (id) => {
  const res = await fetch(`${API_URL}/${id}`);
  if (!res.ok) throw new Error('User not found');
  return res.json();
};
// בודק האם קיים מייל אחר באותו מערכת (לא כולל את המשתמש שעורכים)

export const checkEmailExists = async (email) => {
  const res = await fetch(`${API_URL}/check-email?email=${encodeURIComponent(email)}`);
  if (!res.ok) throw new Error('שגיאה בבדיקת אימייל');
  return await res.json(); // מחזיר true / false
};

export const checkUsernameExists = async (username) => {
  const res = await fetch(`${API_URL}/check-username?username=${encodeURIComponent(username)}`);
  if (!res.ok) throw new Error('שגיאה בבדיקת שם המשתמש');
  return await res.json(); // מחזיר true / false
};

export const addNewUser = async (userData) => {
  const res = await fetch(`${API_URL}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });

  if (!res.ok) {
    const errorData = await res.json();
    const error = new Error(errorData.message || 'שגיאה בהוספת משתמש');
    error.data = errorData;
    throw error;
  }
  

  return await res.json();
};



// עדכון משתמש קיים

export const updateUser = async (id, userData) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
  });

  if (!res.ok) {
    const errorData = await res.json(); // ⬅️ חשוב כדי לקבל את ההודעה מהשרת
    throw new Error(errorData.message || 'שגיאה בעדכון המשתמש');
  }

  return res.json(); // אם הצליח
};


export const loginUser = async (username, password) => {
  const res = await fetch(`${API_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });

  if (!res.ok) throw new Error('Invalid username or password');
  const data = await res.json();
  console.log("🔥 משתמש מהשרת:", data.user)
  return data.user; // <<< נחזיר רק את המשתמש
};
// מחיקת משתמש
export const deleteUser = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete user');
  return res.json();
};