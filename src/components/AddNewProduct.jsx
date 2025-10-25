import React from 'react'

const AddNewProduct = () => {
  return (
    
    <div className='w-full h-full lg: m-18 ml-55 '>
           <div className=' w-[50%]   rounded-2xl shadow-2xl lg: p-5 '>
              
              <h2 className='text-xl font-bold'>Add New Product </h2>
            
            <form  className='rounded-xl '>
 
                <div>
                   <label for="text" class="block text-sm/6 font-medium text-gray-900 lg: pl-2 ">Name</label>
                   <div class="mt-1">
                      <input id="text" type="text" name="text" required autocomplete="text" className="block w-full rounded-md bg-black/10 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 " />
                   </div>
                </div>
                <div>
                   <label for="Description" class="block text-sm/6 font-medium text-gray-900 lg: pl-2 ">Description</label>
                   <div class="mt-1">
                      <input id="Description" type="text" name="Description" required ="Description" className="block w-full rounded-md bg-black/10 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 " />
                   </div>
                </div>
                <div>
                   <label for="Price" class="block text-sm/6 font-medium text-gray-900 lg: pl-2 ">Price</label>
                   <div class="mt-1">
                      <input id="Price" type="number" name="Price" required ="price" className="block w-full rounded-md bg-black/10 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 " />
                   </div>
                </div>
                <div>
                   <label for="Stock" class="block text-sm/6 font-medium text-gray-900 lg: pl-2 ">Stock</label>
                   <div class="mt-1">
                      <input id="Stock" type="number" name="Stock" required autocomplete="Stock" className="block w-full rounded-md bg-black/10 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 " />
                   </div>
                </div>
                <div>
                  <label for="Stock" class="block text-sm/6 font-medium text-gray-900 lg: pl-2 ">Stock</label>
                  <select name="" id="categires" className="block w-full rounded-md bg-black/10 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 ">
                    <option value="Select categoires">Select categoires</option>
                     <option value="LG">LG</option>
                     <option value="Zebronic">Zebronic</option>
                     <option value="dell">Dell</option>
                     <option value="LG">LG</option>
                  </select>
                </div>

                <div className='space-x-3 flex  justify-end lg: mt-5 pr-6 '>
                  <button className='border rounded-2xl bg-red-500  font-semibold lg: p-1 px-2 hover:bg-red
                  -600'>Cancel</button>
                  <button className='border rounded-2xl bg-green-500  font-semibold lg: p-1 px-2 hover:bg-green-600 '>Save</button>
                </div>
            </form>
           </div>

    </div>
  )
}

export default AddNewProduct