import React, { useMemo } from "react";
import Task from "./Task";
import { useStore } from "../store";

const Columns = ({ state }) => {
  // const tasks = useStore((store) => store.tasks.filter((task) => task.status === state));

  const tasks = useStore((store) => store.tasks);

  const fileteredTasks = useMemo(
    () => tasks.filter((task) => task.state === state),
    [tasks, state],
  );

  return (
    <div className="bg-[#222222] min-h-80 lg:w-[32%] sm:w-[48%] w-[98%] text-white rounded-sm px-3 py-4">
      <p className="mb-4">{state}</p>

      {fileteredTasks.map((task) => <Task key={task.title} title={task.title} />)}
    </div>
  );
};

export default Columns;
