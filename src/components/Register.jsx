import React, { useState } from 'react'

const Register = () => {

 const [registers, setregisters] = useState(JSON.parse(localStorage.getItem('register')) || []);



 const [ username , setusername] =useState()
 const [ mail , setmail] =useState()
 const [ number , setnumber] =useState()
 const [ doj , setdoj] =useState()
 const [ password , setpassword] =useState()
 
 console.log(username)
const saveRegister =(update)=>{
    localStorage.setItem('register', JSON.stringify(update))
    setregisters(update)
}

 const register =(e)=>{
    e.preventDefault()
     const newregister = { id: Date.now(), username,password , mail,number,doj };
    saveRegister([...registers, newregister]);
    setusername("");  setmail(""); setnumber(""); setdoj(""); setpassword('');
    // console.log("hnh")
 }

  return (
    <div className='w-full h-auto'>
              <div className='w-[50%] h-auto shadow-2xl rounded-xl lg : mt-5 ml-55 p-5 '>
               <h2 className='font-bold text-2xl lg: pl-3 ml-50 m3-5 '>Register</h2>
                 <form onSubmit={register}  method='POST' className='mt-7 space-y-4' >
                        <div>
                          <label id="name" className="block text-sm/6 font-medium text-gray-900">User Name</label>
                          <div className="mt-2">
                              <input onChange={(e)=>{setusername(e.target.value)}} id="name" type="text" name="text"  className="block w-full rounded-md bg-black/5 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 "required />
                           </div>
                        </div>

                        <div>
                          <label id="email" className="block text-sm/6 font-medium text-gray-900">Email address</label>
                          <div className="mt-2">
                              <input onChange={(e)=>{setmail(e.target.value)}} id="email" type="email" name="email" required className="block w-full rounded-md bg-black/5 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 " />
                           </div>
                        </div>
                        <div>
                          <label id="number" className="block text-sm/6 font-medium text-gray-900">Contact No. </label>
                          <div className="mt-2">
                              <input onChange={(e)=>{setnumber(e.target.value)}} id="number" type="number" name="number" required className="block w-full rounded-md bg-black/5 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 " />
                           </div>
                        </div>
                        <div>
                          <label id="date" className="block text-sm/6 font-medium text-gray-900">Date of joining</label>
                          <div className="mt-2">
                              <input onChange={(e)=>{setdoj(e.target.value)}} id="date" type="date" name="date" required className="block w-full rounded-md bg-black/5 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 " />
                           </div>
                        </div>
                        <div>
                          <label id="password" className="block text-sm/6 font-medium text-gray-900">Password</label>
                          <div className="mt-2">
                              <input onChange={(e)=>{setpassword(e.target.value)}} id="password" type="password" required name="password"  className="block w-full rounded-md bg-black/5 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 " />
                           </div>
                        </div>
                        <div>
                           <button type="submit" className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500">Register</button>
                         </div>
                 </form>

                
              </div>
    </div>
  )
}

export default Register