import React from 'react';
import { useNavigate } from 'react-router-dom';

const Logout = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <div className="flex flex-col items-center justify-center h-64">
      <h2 className="text-2xl font-bold mb-3">Are you sure you want to logout?</h2>
      <button onClick={handleLogout} className="bg-red-600 text-white px-5 py-2 rounded">
        Logout
      </button>
    </div>
  );
};

export default Logout;
