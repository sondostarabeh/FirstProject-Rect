
const API_BASE = 'http://localhost:5000/api/registrations';

export const fetchUserRegistrations = async (userId) => {
  const res = await fetch(`${API_BASE}/by-user?userId=${userId}`);
  if (!res.ok) throw new Error('Failed to fetch registrations');
  return res.json();
};

export const cancelUserRegistration = async (regId) => {
  console.log(regId)
const res=await fetch(`${API_BASE}/${regId}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to cancel registration');
  return res.json();
};

export const addRegistration = async (registrationData) => {
  const res = await fetch('http://localhost:5000/api/registrations', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${localStorage.getItem('token')}`,
    },
    body: JSON.stringify(registrationData),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || 'Failed to add registration');
  }

  return data;
};


export const updateUserDetails = async (userId, data) => {
  const res = await fetch(`${API_BASE}/users/${userId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update user');
  return res.json();
};
