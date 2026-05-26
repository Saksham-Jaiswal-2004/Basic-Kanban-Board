import React from 'react'
import { useStore } from '../store';
import { MdDelete } from "react-icons/md";

const Task = ({title}) => {

  const STATUS = "PLANNED";

  const task = useStore((store) => store.tasks.find((task) => task.title === title));
  const setDraggedTask = useStore((store) => store.setDraggedTask);
  const deleteTask = useStore((store) => store.deleteTask);
  
  return (
    <div className='relative bg-white rounded-sm min-h-20 text-black px-2 py-3 my-2 cursor-move' onDragStart={() => {setDraggedTask(task.title)}} draggable>
        {task.title}

        <div className={`status absolute top-1 right-8 text-sm px-2 py-1 rounded-xl ${task.state==="PLANNED" ? "bg-gray-400" : task.state==="DONE" ? "bg-green-400" : task.state==="ONGOING" ? "bg-yellow-400" : ""}`}>{task.state}</div>
        <div className="status absolute top-1 right-0 text-lg px-2 py-1"><MdDelete className='cursor-pointer text-red-600 hover:text-red-800' onClick={() => deleteTask(task.title)} /></div>
    </div>
  )
}

export default Task
