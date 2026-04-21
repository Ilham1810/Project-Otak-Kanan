import React, { useState, useEffect } from 'react';

export default function ProfilePage() {
  const [user, setUser] = useState({
    name: '',
    email: ''
  });

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user'));
    if (userData) {
      setUser(userData);
    }
  }, []);

  return (
    <main className="h-full overflow-y-auto bg-gray-50">
      <div className="container grid px-6 mx-auto">
        <div className="my-6 flex justify-between items-center">
          <h1 className="text-2xl font-semibold text-gray-700">Edit Profile</h1>
        </div>
        <div className="w-full overflow-hidden rounded-lg shadow-xs">
            <label htmlFor="name">
              User Name
              <input
                type="text"
                name="name"
                value={user.name}
                className="w-full border-2 py-2 px-2 rounded-lg"
                readOnly
              />
            </label>
            <label htmlFor="email" className="pt-3">
              User Email
              <input
                type="text"
                name="email"
                value={user.email}
                className="w-full border-2 py-2 px-2 rounded-lg"
                readOnly
              />
            </label>
        </div>
      </div>
    </main>
  );
}
