import React, { useState } from 'react';

const Navbar = () => {


  return (
    <nav className="w-full bg-gray-900 text-white py-3 px-6 flex justify-between items-center">
      <h1 className="text-2xl font-bold">Warehouse<span className="text-blue-400">-IT</span></h1>

      <h5 className='p-1 border rounded-md'><a href="/Signup">Sign in</a></h5>
    </nav>
  );
};

export default Navbar
