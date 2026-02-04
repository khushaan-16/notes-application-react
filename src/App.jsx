import React, { useState } from 'react'
import { X } from 'lucide-react';

const App = () => {

const [title, setTitle] = useState('')
const [details, setDetails] = useState('')

const [task, setTask] = useState([])


const submitHandler = (e) => {
  e.preventDefault()

    const copyTask = [...task];
    copyTask.push({title, details})

    setTask(copyTask)
   

  setTitle('')
  setDetails('')
}
 
  const deleteNote = (idx) => {
     const copyTask = [...task];
    
     copyTask.splice(idx,1)

     setTask(copyTask)
  }
  


  return (
    <div className='h-screen lg:flex bg-black text-white'>

      <form onSubmit={(e)=> {
        submitHandler(e)
      }} className='flex items-start lg:w-1/2 flex-col  p-10 gap-4' >

        <h1 className='text-4xl font-bold '>Add Notes</h1>

        {/* this is input for heading */}
          <input 
        type="text" 
        placeholder='Enter Notes Heading' 
        className='px-5 py-2 w-full rounded font-medium border-2 outline-none'
        value={title}
        onChange={(e)=>{
          setTitle(e.target.value)
        }}>
        </input>

        {/* this is detailed input */}
        <textarea type='text' 
        className='px-5 py-2 h-30 w-full rounded font-medium border-2 outline-none'
         placeholder='Enter Details'
         value={details}
         onChange={(e)=>{
          setDetails(e.target.value)
         }}>
        </textarea>

        <button className='bg-white font-medium active:bg-gray-500 text-black w-full px-5 py-2 rounded outline-none'>Add Notes</button>

        </form>


        <div className='p-10 lg:border-l-2 lg:w-1/2'>

        <h1 className='text-4xl font-bold ml-20'>Recent Notes</h1>

          <div className='flex flex-wrap gap-5 mt-5 ml-15 h-90% overflow-auto'>
          {task.map(function(elem, idx){

            return <div key={idx} className=" relative h-52 w-47 rounded-2xl text-black bg-cover p-5 bg-white">
              <button onClick={() => {
                deleteNote(idx)
              }} className='absolute top-1 right-2 rounded-2xl p-1 bg-gray-500 cursor-pointer active:scale-95'><X size={16} strokeWidth={2.5} /></button>
              <h3 className='text-xl font-bold leading-tight'>{elem.title}</h3>
              <p  className='font-semibold mt-2'>{elem.details}</p>
            </div>
          })}
          </div>

        </div>
    </div>
  )
}

export default App

