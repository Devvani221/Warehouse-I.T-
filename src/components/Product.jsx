import React, { useState, useEffect } from 'react';

const Product = () => {
  const [products, setProducts] = useState(JSON.parse(localStorage.getItem('products')) || []);
  const [name, setName] = useState('');
  const [qty, setQty] = useState('');
  const [price, setPrice] = useState('');

  //  save the data 
  const saveProducts = (updated) => {
    localStorage.setItem('products', JSON.stringify(updated));
    setProducts(updated);
  };

  const addProduct = (e) => {
    e.preventDefault();
    const newProduct = { id: Date.now(), name, qty, price };
    saveProducts([...products, newProduct]);
    setName(''); setQty(''); setPrice('');
  };

  const deleteProduct = (id) => saveProducts(products.filter(p => p.id !== id));

  return (
    <div>
      <h2 className="font-bold text-2xl mb-3">Products</h2>
      <form onSubmit={addProduct} className="flex gap-2 flex flex-col  mb-12  shadow-2xl rounded-xl lg: p-5 px-19">
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" className="block w-full rounded-md bg-black/10 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 " />
        <input value={qty} onChange={e=>setQty(e.target.value)} placeholder="Qty" className="block w-full rounded-md bg-black/10 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 " />
        <input value={price} onChange={e=>setPrice(e.target.value)} placeholder="Price" className="block w-full rounded-md bg-black/10 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 " />
        <button className="bg-blue-500 text-white px-3 py-1 rounded">Add</button>
      </form>

      <ul>
        {products.map((p, i) => (
          <li key={p.id} className="flex justify-between border-b py-2">
            <span>{i+1}. {p.name} ({p.qty}) - ₹{p.price}</span>
            <button onClick={()=>deleteProduct(p.id)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Product
