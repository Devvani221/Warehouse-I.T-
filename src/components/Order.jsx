import React, { useState } from 'react';

const Order = () => {
  const [orders, setOrders] = useState(JSON.parse(localStorage.getItem('orders')) || []);
  const [product, setProduct] = useState('');
  const [qty, setQty] = useState('');
  const [total, setTotal] = useState('');

  const saveOrders = (updated) => {
    localStorage.setItem('orders', JSON.stringify(updated));
    setOrders(updated);
  };

  const addOrder = (e) => {
    e.preventDefault();
    const newOrder = { id: Date.now(), product, qty, total };
    saveOrders([...orders, newOrder]);
    setProduct(''); setQty(''); setTotal('');
  };

  const deleteOrder = (id) => saveOrders(orders.filter(o => o.id !== id));

  return (
    <div>
      <h2 className="font-bold text-2xl mb-3">Orders</h2>
      <form onSubmit={addOrder} className="flex gap-2 mb-7 flex-col lg: p-5 px-15">
        <input value={product} onChange={e=>setProduct(e.target.value)} placeholder="Product" className="block w-full rounded-md bg-black/10 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 " />
        <input value={qty} onChange={e=>setQty(e.target.value)} placeholder="Qty" className="block w-full rounded-md bg-black/10 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 " />
        <input value={total} onChange={e=>setTotal(e.target.value)} placeholder="Total ₹" className="block w-full rounded-md bg-black/10 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 " />
        <button className="bg-blue-500 text-white px-3 py-1 rounded">Add</button>
      </form>
          <hr />
      <ul className='mt-6'>
        {orders.map((o, i) => (
          <li key={o.id} className="flex justify-between border-b py-2">
            <span>{i+1}. {o.product} ({o.qty}) - ₹{o.total}</span>
            <button onClick={()=>deleteOrder(o.id)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Order;
