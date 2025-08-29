import React, { useState } from 'react'
import { data } from 'react-router-dom'

const App = () => {
  const [form,setform]=useState({image:"",name:"",email:"",age:"",Password:""})
  const [submit,submited]=useState(null)
 let handelform=(e)=>{
  e.preventDefault()
  submited(form)
 }

  return (
    <div className='h-screen w-full bg-[#399e9e] flex  justify-center items-center flex-col'>
      <div className='h-66 w-50 rounded-2xl p-2 flex items-center justify-center bg-[#0077b6]'>
        <form action="" onSubmit={handelform} >
          <input className='border-2' type='Url' placeholder='Paste image url'onChange={(e)=>setform({...form,image:e.target.value})}></input>
          <label>Name</label>
        <input type='text' placeholder='Enter your name'  className='border-2' onChange={(e)=> setform({...form , name:e.target.value})}></input>
              <label>Email</label>
        <input type='email' placeholder='Enter your email' className='border-2'onChange={(e)=>setform({...form, email:e.target.value})}></input>
              <label>Age</label>
        <input type='age' placeholder='Enter your age' className='border-2'onChange={(e)=>setform({...form,age:e.target.value})}></input>
              <label>Password</label>
        <input type='Password' placeholder='Enter your password' className='border-2'onChange={(e)=>setform({...form ,Password:e.target.value})}></input>
        <input type='submit'/>
      </form>
      </div>

      {/* {form.map((itm)=>(
        <div className='h-66 w-50 bg-gray-400'>
          <h1>{itm.name}</h1>
          <h1>{itm.age}</h1>
          <h1>{itm.Password}</h1>
        </div>
      ))} */}
       {submit && (
       <div className='mt-6 p-4 h-77 w-56  bg-gray-400 rounded'>
        <img  className='h-15 w-15 rounded-full' src={submit.image}></img>
        <h1>Name: {submit.name}</h1>
        <h1>Email: {submit.email}</h1>
        <h1>Age: {submit.age}</h1>
        <h1>Password: {submit.Password}</h1>
      </div>
       )}
      
    </div>
  )
}

export default App
