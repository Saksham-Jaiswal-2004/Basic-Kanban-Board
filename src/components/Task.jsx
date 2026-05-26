import React from 'react'
import { useStore } from '../store';

const Task = ({title}) => {

  const STATUS = "PLANNED";

  const task = useStore((store) => store.tasks.find((task) => task.title === title))
  
  return (
    <div className='relative bg-white rounded-sm min-h-20 text-black px-2 py-3 my-2'>
        {task.title}

        <div className={`status absolute top-1 right-2 text-sm px-2 py-1 rounded-xl ${task.state==="PLANNED" ? "bg-gray-400" : task.state==="DONE" ? "bg-green-400" : task.state==="ONGOING" ? "bg-yellow-400" : ""}`}>{task.state}</div>
    </div>
  )
}

export default Task
