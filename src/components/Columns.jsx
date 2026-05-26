import React, { useMemo, useState } from "react";
import Task from "./Task";
import { useStore } from "../store";

const Columns = ({ state }) => {
  const [text, setText] = useState('');
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);

  // const tasks = useStore((store) => store.tasks.filter((task) => task.status === state));

  const tasks = useStore((store) => store.tasks);

  const fileteredTasks = useMemo(
    () => tasks.filter((task) => task.state === state),
    [tasks, state],
  );

  const addTask = useStore((store) => store.addTask);
  const setDraggedTask = useStore((store) => store.setDraggedTask);
  const draggedTask = useStore((store) => store.draggedTask);
  const moveTask = useStore((store) => store.moveTask);

  return (
    <div className={`bg-[#222222] border-2 border-dashed ${drop ? "border-gray-500" : " border-transparent"} min-h-80 lg:w-[32%] sm:w-[48%] w-[98%] text-white rounded-sm px-3 py-4`} onDragOver={(e) => {setDrop(true); e.preventDefault()}} onDragLeave={(e) => {setDrop(false); e.preventDefault()}} onDrop={(e) => {setDrop(false); moveTask(draggedTask, state); setDraggedTask(null);}}>
      <div className="w-full flex justify-between items-center mb-4">
        <p className="">{state}</p>
        <button className="cursor-pointer border border-gray-800 bg-gray-400 hover:bg-gray-400/80 text-black px-4 py-1 rounded-xl transition-all ease-in-out duration-200" onClick={() => setOpen(!open)}>Add</button>
      </div>

      {fileteredTasks.map((task) => <Task key={task.title} title={task.title} />)}

      {open && 
        <div className="modal absolute w-screen h-screen top-0 left-0 bg-black/50 z-999 backdrop-blur-xs flex justify-center items-center">
          <div className="modal-content bg-black/10 backdrop-blur-xs h-[20vh] w-[20%] px-5 py-2 flex flex-col gap-6 justify-center items-center rounded-xl">
            <input type="text" name="task" id="task" className="border-l border-b border-gray-400 rounded-sm px-2 py-1 outline-none w-full text-sm" placeholder="Task Title" onChange={(e) => setText(e.target.value)} value={text} />
            <div className="w-full flex justify-center items-center gap-4">
              <button className="bg-gray-900/80 hover:bg-gray-800/50 hover:text-gray-300 w-[45%] rounded-md px-3 py-1" onClick={() => {setText(""); setOpen(false)}}>Cancel</button>
              <button className="bg-gray-900/80 hover:bg-gray-800/50 hover:text-gray-300 w-[45%] rounded-md px-3 py-1" onClick={() => {addTask(text, state); setText(""); setOpen(false)}}>Submit</button>
            </div>
          </div>
        </div>
      }
    </div>
  );
};

export default Columns;
