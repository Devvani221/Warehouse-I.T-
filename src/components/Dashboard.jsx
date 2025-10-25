import React from 'react';

const Dashboard = () => {
  const products = JSON.parse(localStorage.getItem('products')) || [];
  const categories = JSON.parse(localStorage.getItem('categories')) || [];
  const orders = JSON.parse(localStorage.getItem('orders')) || [];

  const totalIncome = orders.reduce((sum, o) => sum + Number(o.total || 0), 0);

  return (
    <div>
      <h2 className="font-bold text-2xl mb-4">Dashboard</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-blue-500 text-white rounded-xl p-4 text-center">
          <h5>Total Products</h5>
          <p className="text-2xl font-bold">{products.length}</p>
        </div>
        <div className="bg-green-500 text-white rounded-xl p-4 text-center">
          <h5>Categories</h5>
          <p className="text-2xl font-bold">{categories.length}</p>
        </div>
        <div className="bg-yellow-400 text-white rounded-xl p-4 text-center">
          <h5>Total Orders</h5>
          <p className="text-2xl font-bold">{orders.length}</p>
        </div>
        <div className="bg-purple-700 text-white rounded-xl p-4 text-center">
          <h5>Total Income</h5>
          <p className="text-2xl font-bold">₹{totalIncome}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard
