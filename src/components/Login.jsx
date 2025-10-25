import React, { useState } from 'react'

const Login = () => {

  const [users, setusers] = useState(JSON.parse(localStorage.getItem('user')) || []);
  // console.log(users)

 const [name , setname ] = useState()
 const [password , setpassword ] = useState()
   
 const saveUser = (update) =>{
    localStorage.setItem('user', JSON.stringify(update))
    setusers(update)
    // console.log(setname,update)
 }


 const singup =(e)=>{
    e.preventDefault()
     const newuser = { id: Date.now(), name,password };
    saveUser([...users, newuser]);
// console.log("mjkjkak", id)
 }


  return (

    <div class="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
  <div class="sm:mx-auto sm:w-full sm:max-w-sm">
    <img src="data:image/jpeg;base64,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" alt="Your Company" class="mx-auto h-15 w-auto" />
    <h2 class="mt-5 text-center text-2xl/9 font-bold tracking-tight ">Login your Account </h2>
  </div>

  <div class="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
    <form onSubmit={singup} method="POST" class="space-y-6">
      <div>
        <label for="email" class="block text-sm/6 font-medium text-gray-900">Email address</label>
        <div class="mt-2">
          <input onChange={(e)=>{setname(e.target.value)}} id="email" type="email" name="email" required autocomplete="email" className="block w-full rounded-md bg-black/5 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 " />
        </div>
      </div>

      <div>
        <div class="flex items-center justify-between">
          <label for="password" class="block text-sm/6 font-medium text-gray-900">Password</label>
          <div class="text-sm">
            <a href="#" class="font-semibold text-indigo-400 hover:text-indigo-300">Forgot password?</a>
          </div>
        </div>
        <div class="mt-2">
          <input onChange={(e)=>{setpassword(e.target.value)}} id="password" type="password" name="password" required autocomplete="current-password" className=" w-full rounded-md bg-black/5 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-black/10  placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" />
        </div>
      </div>

      <div>
        <button type="submit" class="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500">Log in</button>
      </div>
    </form>

    <p class="mt-10 text-center text-sm/6 text-gray-400">
      Not a member?
      <a href="/register" class="font-semibold text-indigo-400 hover:text-indigo-300">register</a>
    </p>
  </div>
</div>
    
  )
}

export default Login