import React, { useState } from 'react';

const Supplier = () => {
  const [suppliers, setSuppliers] = useState(JSON.parse(localStorage.getItem('suppliers')) || []);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');

  const saveSuppliers = (updated) => {
    localStorage.setItem('suppliers', JSON.stringify(updated));
    setSuppliers(updated);
  };

  const addSupplier = (e) => {
    e.preventDefault();
    const newSupplier = { id: Date.now(), name, contact };
    saveSuppliers([...suppliers, newSupplier]);
    setName(''); setContact('');
  };

  const deleteSupplier = (id) => saveSuppliers(suppliers.filter(s => s.id !== id));

  return (
    <div>
      <h2 className="font-bold text-2xl mb-3">Suppliers</h2>
      <form onSubmit={addSupplier} className="flex flex-col gap-2 mb-4">
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" className="block w-full rounded-md bg-black/10 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 " />
        <input value={contact} onChange={e=>setContact(e.target.value)} placeholder="Contact" className="block w-full rounded-md bg-black/10 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 " />
        <button className="bg-blue-500 text-white px-3 py-1 rounded">Add</button>
      </form>

      <ul>
        {suppliers.map((s, i) => (
          <li key={s.id} className="flex justify-between border-b py-2">
            <span>{i+1}. {s.name} ({s.contact})</span>
            <button onClick={()=>deleteSupplier(s.id)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Supplier;
