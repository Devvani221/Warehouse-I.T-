import React, { useState } from 'react';

const Categories = () => {
  const [categories, setCategories] = useState(JSON.parse(localStorage.getItem('categories')) || []);
  const [name, setName] = useState('');

  const saveCategories = (updated) => {
    localStorage.setItem('categories', JSON.stringify(updated));
    setCategories(updated);
  };

  const addCategory = (e) => {
    e.preventDefault();
    const newCat = { id: Date.now(), name };
    saveCategories([...categories, newCat]);
    setName('');
  };

  const deleteCategory = (id) => saveCategories(categories.filter(c => c.id !== id));

  return (
    <div>
      <h2 className="font-bold text-2xl mb-3">Categories</h2>
      <form onSubmit={addCategory} className="flex flex-col space-y-3 w-85  shadow-2xl rounded-xl gap-2 mb-4 lg: p-5">
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Category name" className="block w-full rounded-md bg-black/10 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 " />
        <button className="bg-blue-500 text-white px-3 py-1 rounded">Add</button>
      </form>

      <ul>
        {categories.map((c, i) => (
          <li key={c.id} className="flex justify-between border-b py-2">
            <span>{i+1}. {c.name}</span>
            <button onClick={()=>deleteCategory(c.id)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Categories;
