const API_URLL = 'http://localhost:5000/api/classes';

// מחיקת חוג לפי ID
export const deleteClass = async (id) => {
  const res = await fetch(`${API_URLL}/${id}`, {
    method: 'DELETE',
  });

  if (!res.ok) throw new Error('Failed to delete class');
  return res.json();
};
export const updateClass = async (id, updatedData) => {
  const res = await fetch(`${API_URLL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(updatedData)
  });

  if (!res.ok) {
    throw new Error('שגיאה בעדכון החוג');
  }

  return res.json();
};
// שליפת כל החוגים
export const fetchAllClasses = async () => {
  const res = await fetch(API_URLL);

  if (!res.ok) throw new Error('Failed to fetch classes');
  return res.json();
};
export const addClass=async(classData)=>{
    const res = await fetch(API_URLL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(classData),
      });
      if (!res.ok) throw new Error('Failed to create class');
      return res.json();
    };
export const fetchClassById = async (id) => {
    if (!id) throw new Error('חסר מזהה ID');
  const res = await fetch(`${API_URLL}/${id}`);
  if (!res.ok) throw new Error('Class not found');
  return res.json();
};

